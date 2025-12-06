/**
 * Utilitários do Serviço de Recomendação
 *
 * Este módulo contém funções auxiliares reutilizáveis que podem ser
 * facilmente estendidas ou substituídas para adicionar novas funcionalidades.
 *
 * ARQUITETURA MODULAR:
 * Cada função tem uma responsabilidade única e pode ser testada/modificada
 * independentemente, facilitando manutenção e extensão.
 */

/**
 * Calcula o score de match de um produto baseado em preferências e funcionalidades
 *
 * Esta função pode ser facilmente estendida para:
 * - Adicionar pesos diferentes para preferências vs funcionalidades
 * - Implementar algoritmos de scoring mais complexos
 * - Adicionar novos critérios de match
 *
 * @param {Object} product - Produto a ser avaliado
 * @param {Array} selectedPreferences - Preferências selecionadas pelo usuário
 * @param {Array} selectedFeatures - Funcionalidades selecionadas pelo usuário
 * @returns {Object} Objeto com score e detalhes dos matches
 */
export const calculateProductScore = (
  product,
  selectedPreferences = [],
  selectedFeatures = []
) => {
  // Conta quantas preferências do produto estão nas preferências selecionadas
  const preferenceMatches =
    product.preferences?.filter((pref) => selectedPreferences.includes(pref))
      .length || 0;

  // Conta quantas funcionalidades do produto estão nas funcionalidades selecionadas
  const featureMatches =
    product.features?.filter((feat) => selectedFeatures.includes(feat))
      .length || 0;

  // Score total: soma de matches de preferences e features
  // EXTENSIBILIDADE: Pode ser modificado para usar pesos diferentes
  // Exemplo: const totalScore = (preferenceMatches * 2) + featureMatches;
  const totalScore = preferenceMatches + featureMatches;

  return {
    preferenceMatches,
    featureMatches,
    totalScore,
  };
};

/**
 * Adiciona informações de score aos produtos
 *
 * Esta função pode ser estendida para:
 * - Adicionar mais informações de análise
 * - Calcular métricas adicionais
 * - Preparar dados para algoritmos mais complexos
 *
 * @param {Array} products - Lista de produtos
 * @param {Array} selectedPreferences - Preferências selecionadas
 * @param {Array} selectedFeatures - Funcionalidades selecionadas
 * @returns {Array} Produtos com informações de score adicionadas
 */
export const enrichProductsWithScore = (
  products,
  selectedPreferences,
  selectedFeatures
) => {
  return products.map((product, index) => {
    const scoreData = calculateProductScore(
      product,
      selectedPreferences,
      selectedFeatures
    );

    return {
      ...product,
      ...scoreData,
      score: scoreData.totalScore,
      originalIndex: index, // Mantém o índice original para resolver empates
    };
  });
};

/**
 * Filtra produtos que têm pelo menos um match
 *
 * Esta função pode ser estendida para:
 * - Adicionar filtros adicionais (ex: categoria, preço)
 * - Implementar filtros dinâmicos baseados em regras
 * - Adicionar threshold mínimo de score
 *
 * @param {Array} productsWithScore - Produtos com score calculado
 * @param {number} minScore - Score mínimo para considerar (padrão: 1)
 * @returns {Array} Produtos filtrados
 */
export const filterMatchedProducts = (productsWithScore, minScore = 1) => {
  return productsWithScore.filter((product) => product.score >= minScore);
};

/**
 * Função de comparação para ordenação de produtos
 *
 * Esta função pode ser estendida para:
 * - Adicionar mais critérios de ordenação
 * - Implementar ordenação personalizada
 * - Adicionar pesos diferentes para diferentes critérios
 *
 * @param {Object} a - Primeiro produto
 * @param {Object} b - Segundo produto
 * @returns {number} Resultado da comparação (-1, 0, ou 1)
 */
export const compareProducts = (a, b) => {
  // Primeiro critério: score (maior é melhor)
  if (b.score !== a.score) {
    return b.score - a.score;
  }
  // Segundo critério (empate): retorna o último produto (maior índice original)
  return b.originalIndex - a.originalIndex;
};

/**
 * Ordena produtos por score e resolve empates
 *
 * Esta função pode ser estendida para:
 * - Usar diferentes algoritmos de ordenação
 * - Adicionar ordenação secundária por outros campos
 * - Implementar ordenação customizada por tipo de produto
 *
 * @param {Array} products - Produtos a serem ordenados
 * @returns {Array} Produtos ordenados
 */
export const sortProducts = (products) => {
  // Cria uma cópia para não mutar o array original
  const sorted = [...products];
  sorted.sort(compareProducts);
  return sorted;
};

/**
 * Remove campos auxiliares dos produtos, mantendo apenas dados originais
 *
 * Esta função pode ser estendida para:
 * - Adicionar transformações nos dados
 * - Formatar dados para diferentes formatos de saída
 * - Adicionar campos calculados adicionais
 *
 * @param {Array} products - Produtos com campos auxiliares
 * @returns {Array} Produtos limpos
 */
export const cleanProductData = (products) => {
  return products.map(
    ({ originalIndex, preferenceMatches, featureMatches, score, ...product }) =>
      product
  );
};

/**
 * Valida se há produtos disponíveis
 *
 * Esta função pode ser estendida para:
 * - Adicionar validações mais complexas
 * - Validar estrutura dos produtos
 * - Adicionar validações de schema
 *
 * @param {Array} products - Lista de produtos
 * @returns {boolean} True se há produtos válidos
 */
export const validateProducts = (products) => {
  return !!(products && Array.isArray(products) && products.length > 0);
};

/**
 * Formata o resultado baseado no tipo de recomendação
 *
 * Esta função pode ser estendida para:
 * - Adicionar novos tipos de recomendação
 * - Implementar formatação customizada
 * - Adicionar metadados ao resultado
 *
 * @param {Array} products - Produtos processados
 * @param {string} recommendationType - Tipo de recomendação
 * @returns {Array} Resultado formatado
 */
export const formatRecommendationResult = (products, recommendationType) => {
  if (!products || products.length === 0) {
    return [];
  }

  if (recommendationType === 'SingleProduct') {
    return [products[0]];
  }

  // Para MultipleProducts ou qualquer outro tipo, retorna todos
  return products;
};
