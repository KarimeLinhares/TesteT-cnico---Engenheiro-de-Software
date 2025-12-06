# Guia de Extensão do Serviço de Recomendação

## 📚 Arquitetura Modular

O serviço de recomendação foi projetado com arquitetura modular para facilitar extensões e manutenção.

### Estrutura de Arquivos

```
frontend/src/services/
├── recommendation.service.js          # Orquestração principal
├── recommendation.service.utils.js    # Funções auxiliares modulares
├── recommendation.service.test.js     # Testes
└── EXTENDING_SERVICE.md               # Este guia
```

### Fluxo Principal

O serviço processa recomendações em 5 fases principais:

1. **FASE 0: Validação** - Valida se há produtos disponíveis
2. **FASE 1: Enriquecimento** - Calcula score para cada produto
3. **FASE 2: Filtragem** - Remove produtos sem matches (score = 0)
4. **FASE 3: Ordenação** - Ordena por score decrescente
5. **FASE 4: Limpeza** - Remove campos auxiliares
6. **FASE 5: Formatação** - Formata resultado baseado no tipo de recomendação

## 🔧 Como Estender o Serviço

### 1. Modificar Cálculo de Score

**Arquivo:** `recommendation.service.utils.js`
**Função:** `calculateProductScore`

**Exemplo: Adicionar pesos diferentes**

```javascript
export const calculateProductScore = (
  product,
  selectedPreferences = [],
  selectedFeatures = []
) => {
  const preferenceMatches =
    product.preferences?.filter((pref) => selectedPreferences.includes(pref))
      .length || 0;

  const featureMatches =
    product.features?.filter((feat) => selectedFeatures.includes(feat))
      .length || 0;

  // EXTENSÃO: Preferências valem 2x mais que funcionalidades
  const totalScore = preferenceMatches * 2 + featureMatches;

  return {
    preferenceMatches,
    featureMatches,
    totalScore,
  };
};
```

### 2. Adicionar Novos Filtros

**Arquivo:** `recommendation.service.utils.js`
**Função:** `filterMatchedProducts`

**Exemplo: Filtrar por categoria**

```javascript
export const filterMatchedProducts = (
  productsWithScore,
  minScore = 1,
  category = null
) => {
  let filtered = productsWithScore.filter(
    (product) => product.score >= minScore
  );

  // EXTENSÃO: Filtrar por categoria se especificada
  if (category) {
    filtered = filtered.filter((product) => product.category === category);
  }

  return filtered;
};
```

### 3. Modificar Ordenação

**Arquivo:** `recommendation.service.utils.js`
**Função:** `compareProducts` ou `sortProducts`

**Exemplo: Ordenar por nome em caso de empate de score**

```javascript
export const compareProducts = (a, b) => {
  // Primeiro critério: score (maior é melhor)
  if (b.score !== a.score) {
    return b.score - a.score;
  }
  // EXTENSÃO: Segundo critério: nome alfabético (ao invés de índice original)
  const nameComparison = a.name.localeCompare(b.name);
  if (nameComparison !== 0) {
    return nameComparison;
  }
  // Terceiro critério (empate total): retorna o último produto (maior índice original)
  return b.originalIndex - a.originalIndex;
};
```

**Nota:** A implementação atual usa `originalIndex` como segundo critério. Este exemplo mostra como adicionar um critério adicional (nome) antes do índice original.

### 4. Adicionar Novos Tipos de Recomendação

**Arquivo:** `recommendation.service.utils.js`
**Função:** `formatRecommendationResult`

**Exemplo: Adicionar tipo "Top3"**

```javascript
export const formatRecommendationResult = (products, recommendationType) => {
  if (!products || products.length === 0) {
    return [];
  }

  if (recommendationType === "SingleProduct") {
    return [products[0]];
  }

  // EXTENSÃO: Novo tipo Top3
  if (recommendationType === "Top3") {
    return products.slice(0, 3);
  }

  // MultipleProducts ou padrão
  return products;
};
```

### 5. Adicionar Novas Fases ao Processo

**Arquivo:** `recommendation.service.js`
**Função:** `getRecommendations`

**Exemplo: Adicionar fase de agrupamento por categoria**

```javascript
import {
  validateProducts,
  enrichProductsWithScore,
  filterMatchedProducts,
  sortProducts,
  cleanProductData,
  formatRecommendationResult,
} from "./recommendation.service.utils";
import { groupByCategory } from "./recommendation.service.utils";

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: "",
  },
  products
) => {
  // FASE 0: Validação
  if (!validateProducts(products)) {
    return [];
  }

  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType,
  } = formData;

  // FASE 1: Enriquecimento com Score
  const productsWithScore = enrichProductsWithScore(
    products,
    selectedPreferences,
    selectedFeatures
  );

  // FASE 2: Filtragem
  const matchedProducts = filterMatchedProducts(productsWithScore);

  if (matchedProducts.length === 0) {
    return [];
  }

  // FASE 3: Ordenação
  const sortedProducts = sortProducts(matchedProducts);

  // FASE 4: Limpeza dos dados
  const cleanProducts = cleanProductData(sortedProducts);

  // EXTENSÃO: Nova fase - agrupar por categoria
  const groupedProducts = groupByCategory(cleanProducts);

  // FASE 5: Formatação do resultado
  return formatRecommendationResult(
    groupedProducts,
    selectedRecommendationType
  );
};
```

### 6. Criar Funções Auxiliares Personalizadas

**Arquivo:** `recommendation.service.utils.js`

**Exemplo: Função para agrupar por categoria**

```javascript
/**
 * Agrupa produtos por categoria
 *
 * @param {Array} products - Lista de produtos
 * @returns {Object} Produtos agrupados por categoria
 */
export const groupByCategory = (products) => {
  return products.reduce((acc, product) => {
    const category = product.category || "Outros";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});
};
```

## 🧪 Testando Extensões

### Testar Função Auxiliar Individualmente

```javascript
import { calculateProductScore } from "./recommendation.service.utils";

test("Minha extensão funciona", () => {
  const product = {
    preferences: ["A"],
    features: ["B"],
  };
  const score = calculateProductScore(product, ["A"], ["B"]);
  // Com peso 2x para preferências: (1 * 2) + 1 = 3
  expect(score.totalScore).toBe(3);
  expect(score.preferenceMatches).toBe(1);
  expect(score.featureMatches).toBe(1);
});
```

### Testar Integração Completa

```javascript
import recommendationService from "./recommendation.service";
import mockProducts from "../mocks/mockProducts";

test("Extensão integrada funciona", () => {
  const formData = {
    selectedPreferences: ["Automação de marketing"],
    selectedFeatures: [],
    selectedRecommendationType: "SingleProduct",
  };
  const recommendations = recommendationService.getRecommendations(
    formData,
    mockProducts
  );
  // Validar comportamento esperado
  expect(recommendations).toHaveLength(1);
});
```

## 📋 Princípios de Extensibilidade

### ✅ Boas Práticas

1. **Mantenha funções puras**: Sem efeitos colaterais
2. **Uma responsabilidade por função**: Facilita testes e manutenção
3. **Documente extensões**: Adicione comentários explicando mudanças
4. **Mantenha compatibilidade**: Não quebre a API existente
5. **Teste extensões**: Adicione testes para novas funcionalidades

### ❌ Evite

1. **Modificar funções existentes diretamente**: Crie novas ou estenda
2. **Acoplar lógica**: Mantenha funções independentes
3. **Quebrar a API pública**: Mantenha `getRecommendations` compatível
4. **Ignorar testes**: Sempre teste extensões

## 🎯 Exemplos de Extensões Comuns

### Extensão 1: Score com Pesos

```javascript
// Preferências valem 2x, funcionalidades valem 1x
const totalScore = preferenceMatches * 2 + featureMatches;
```

### Extensão 2: Filtro por Preço

```javascript
// Adicionar nova função em recommendation.service.utils.js
export const filterByPrice = (products, maxPrice) => {
  return products.filter((p) => p.price <= maxPrice);
};

// Usar em getRecommendations (recommendation.service.js)
import { filterByPrice } from "./recommendation.service.utils";

const getRecommendations = (formData, products) => {
  // ... fases existentes até matchedProducts ...

  // EXTENSÃO: Filtrar por preço antes de ordenar
  const affordableProducts = filterByPrice(matchedProducts, 1000);

  // Continuar com ordenação...
  const sortedProducts = sortProducts(affordableProducts);
  // ...
};
```

### Extensão 3: Ordenação por Popularidade

```javascript
// Substituir compareProducts em sortProducts
export const compareProducts = (a, b) => {
  // Primeiro critério: score (maior é melhor)
  if (b.score !== a.score) {
    return b.score - a.score;
  }
  // EXTENSÃO: Segundo critério: popularidade (mais popular primeiro)
  if (b.popularity !== a.popularity) {
    return b.popularity - a.popularity;
  }
  // Terceiro critério: índice original (último primeiro)
  return b.originalIndex - a.originalIndex;
};
```

### Extensão 4: Recomendação Híbrida

```javascript
// Modificar calculateProductScore para incluir popularidade
export const calculateProductScore = (
  product,
  selectedPreferences = [],
  selectedFeatures = []
) => {
  const preferenceMatches =
    product.preferences?.filter((pref) => selectedPreferences.includes(pref))
      .length || 0;

  const featureMatches =
    product.features?.filter((feat) => selectedFeatures.includes(feat))
      .length || 0;

  const matchScore = preferenceMatches + featureMatches;
  const popularityScore = product.popularity || 0;

  // EXTENSÃO: Combina score de match (70%) com popularidade (30%)
  const totalScore = matchScore * 0.7 + popularityScore * 0.3;

  return {
    preferenceMatches,
    featureMatches,
    totalScore,
  };
};
```

## 🔄 Fluxo de Extensão Recomendado

1. **Identifique o ponto de extensão** (cálculo, filtro, ordenação, etc.)
2. **Crie função auxiliar** em `utils.js` ou modifique existente
3. **Adicione testes** para a nova funcionalidade
4. **Integre no fluxo principal** se necessário
5. **Documente** a extensão
6. **Valide** que não quebrou funcionalidades existentes

## 📖 Referência de Funções Disponíveis

### Funções Exportadas de `recommendation.service.js`

A função principal:

- `getRecommendations` - Função principal que orquestra todo o fluxo de recomendação

Funções auxiliares exportadas (também disponíveis em `utils.js`):

- `validateProducts` - Valida lista de produtos
- `enrichProductsWithScore` - Adiciona score a todos os produtos
- `filterMatchedProducts` - Filtra produtos com match
- `sortProducts` - Ordena produtos
- `cleanProductData` - Remove campos auxiliares
- `formatRecommendationResult` - Formata resultado final

### Funções Exportadas de `recommendation.service.utils.js`

Todas as funções auxiliares modulares:

- `calculateProductScore` - Calcula score de um produto
- `enrichProductsWithScore` - Adiciona score a todos os produtos
- `filterMatchedProducts` - Filtra produtos com match
- `compareProducts` - Função de comparação para ordenação
- `sortProducts` - Ordena produtos usando compareProducts
- `cleanProductData` - Remove campos auxiliares
- `validateProducts` - Valida lista de produtos
- `formatRecommendationResult` - Formata resultado final

**Nota:** As funções auxiliares são exportadas tanto de `recommendation.service.js` quanto de `recommendation.service.utils.js` para facilitar importação e testes.

### Como Importar

```javascript
// Importar função principal
import recommendationService from "./recommendation.service";
const recommendations = recommendationService.getRecommendations(
  formData,
  products
);

// Importar funções auxiliares do service (re-exportadas)
import {
  calculateProductScore,
  filterMatchedProducts,
} from "./recommendation.service";

// Importar funções auxiliares diretamente do utils
import {
  calculateProductScore,
  filterMatchedProducts,
} from "./recommendation.service.utils";

// Importar todas as funções auxiliares
import {
  validateProducts,
  enrichProductsWithScore,
  filterMatchedProducts,
  sortProducts,
  cleanProductData,
  formatRecommendationResult,
  calculateProductScore,
  compareProducts,
} from "./recommendation.service.utils";
```

### Assinaturas das Funções

```javascript
// Função principal
getRecommendations(
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: '' },
  products
) => Array

// Funções auxiliares
calculateProductScore(product, selectedPreferences = [], selectedFeatures = []) => Object
enrichProductsWithScore(products, selectedPreferences, selectedFeatures) => Array
filterMatchedProducts(productsWithScore, minScore = 1) => Array
compareProducts(a, b) => number
sortProducts(products) => Array
cleanProductData(products) => Array
validateProducts(products) => boolean
formatRecommendationResult(products, recommendationType) => Array
```

Todas essas funções podem ser importadas e usadas independentemente ou estendidas conforme necessário.
