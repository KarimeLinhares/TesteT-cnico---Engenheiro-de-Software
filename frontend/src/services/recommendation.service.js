/**
 * Serviço de Recomendação de Produtos - Arquitetura Modular
 *
 * FEATURE: Modularidade e Extensibilidade
 *
 * Este serviço foi projetado com arquitetura modular para facilitar:
 * - Manutenção: Cada função tem responsabilidade única
 * - Testabilidade: Funções podem ser testadas independentemente
 * - Extensibilidade: Novas funcionalidades podem ser adicionadas facilmente
 * - Reutilização: Funções auxiliares podem ser reutilizadas
 *
 * ESTRUTURA MODULAR:
 * - recommendation.service.utils.js: Funções auxiliares reutilizáveis
 * - recommendation.service.js: Orquestração do fluxo principal
 *
 * COMO ESTENDER:
 * 1. Para modificar cálculo de score: edite calculateProductScore em utils
 * 2. Para adicionar filtros: edite filterMatchedProducts em utils
 * 3. Para mudar ordenação: edite compareProducts ou sortProducts em utils
 * 4. Para novos tipos de recomendação: edite formatRecommendationResult em utils
 * 5. Para adicionar novas fases: adicione funções em utils e chame em getRecommendations
 */

import {
  validateProducts,
  enrichProductsWithScore,
  filterMatchedProducts,
  sortProducts,
  cleanProductData,
  formatRecommendationResult,
} from './recommendation.service.utils';

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  },
  products
) => {
  // FASE 0: Validação (modular e extensível)
  if (!validateProducts(products)) {
    return [];
  }

  // Extrai os dados do formulário
  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType,
  } = formData;

  // FASE 1: Enriquecimento com Score (modular)
  // EXTENSIBILIDADE: Pode ser substituído por algoritmo de score customizado
  const productsWithScore = enrichProductsWithScore(
    products,
    selectedPreferences,
    selectedFeatures
  );

  // FASE 2: Filtragem (modular)
  // EXTENSIBILIDADE: Pode adicionar filtros adicionais aqui
  const matchedProducts = filterMatchedProducts(productsWithScore);

  // Se não houver produtos com match, retorna array vazio
  if (matchedProducts.length === 0) {
    return [];
  }

  // FASE 3: Ordenação (modular)
  // EXTENSIBILIDADE: Pode usar algoritmo de ordenação diferente
  const sortedProducts = sortProducts(matchedProducts);

  // FASE 4: Limpeza dos dados (modular)
  // EXTENSIBILIDADE: Pode adicionar transformações adicionais
  const cleanProducts = cleanProductData(sortedProducts);

  // FASE 5: Formatação do resultado (modular)
  // EXTENSIBILIDADE: Pode adicionar novos tipos de recomendação
  return formatRecommendationResult(cleanProducts, selectedRecommendationType);
};

// Exporta funções auxiliares para permitir uso externo e testes
export {
  validateProducts,
  enrichProductsWithScore,
  filterMatchedProducts,
  sortProducts,
  cleanProductData,
  formatRecommendationResult,
};

// Exporta a função principal
export default { getRecommendations };
