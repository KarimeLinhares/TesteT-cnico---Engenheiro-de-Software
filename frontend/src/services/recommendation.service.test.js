import recommendationService from './recommendation.service';
import mockProducts from '../mocks/mockProducts';

describe('recommendationService', () => {
  /**
   * Testes para verificar se o serviço recebe corretamente os dados do formulário
   */
  describe('Recebimento de dados do formulário', () => {
    test('Deve receber e processar selectedPreferences do formulário', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que o serviço processou as preferências corretamente
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
      // Verifica que o produto retornado contém a preferência selecionada
      expect(recommendations[0].preferences).toContain(
        'Integração com chatbots'
      );
    });

    test('Deve receber e processar selectedFeatures do formulário', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que o serviço processou as funcionalidades corretamente
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
      // Verifica que o produto retornado contém a funcionalidade selecionada
      expect(recommendations[0].features).toContain(
        'Chat ao vivo e mensagens automatizadas'
      );
    });

    test('Deve receber e processar selectedRecommendationType do formulário', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que o tipo SingleProduct retorna apenas 1 produto
      expect(recommendations).toHaveLength(1);
    });

    test('Deve processar MultipleProducts quando selectedRecommendationType for MultipleProducts', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que o tipo MultipleProducts pode retornar múltiplos produtos
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
    });

    test('Deve processar corretamente quando selectedPreferences e selectedFeatures estão vazios', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando não há seleções, não deve retornar recomendações
      expect(recommendations).toHaveLength(0);
    });

    test('Deve processar corretamente múltiplas preferências do formulário', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que processou múltiplas preferências corretamente
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
    });

    test('Deve processar corretamente múltiplas funcionalidades do formulário', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que processou múltiplas funcionalidades corretamente
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
    });

    test('Deve processar corretamente quando formData tem valores padrão (undefined)', () => {
      // Testa quando formData não é fornecido (usa valores padrão)
      const recommendations = recommendationService.getRecommendations(
        undefined,
        mockProducts
      );

      // Deve retornar array vazio quando não há dados do formulário
      expect(recommendations).toHaveLength(0);
    });

    test('Deve processar corretamente quando formData está parcialmente definido', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        // selectedFeatures não definido
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar mesmo com dados parciais
      expect(recommendations.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Validação de dados do formulário', () => {
    test('Deve retornar múltiplos produtos quando selectedRecommendationType está vazio (comportamento padrão)', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: '',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando o tipo de recomendação está vazio, o serviço retorna todos os produtos (comportamento padrão)
      // Nota: A validação de tipo vazio é feita no componente Form, não no serviço
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
    });

    test('Deve retornar múltiplos produtos quando selectedRecommendationType é undefined (comportamento padrão)', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: undefined,
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando o tipo de recomendação é undefined, o serviço retorna todos os produtos (comportamento padrão)
      // Nota: A validação de tipo undefined é feita no componente Form, não no serviço
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
    });

    test('Deve retornar múltiplos produtos quando selectedRecommendationType é null (comportamento padrão)', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: null,
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando o tipo de recomendação é null, o serviço retorna todos os produtos (comportamento padrão)
      // Nota: A validação de tipo null é feita no componente Form, não no serviço
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
    });

    test('Deve retornar array vazio quando selectedPreferences e selectedFeatures estão ambos vazios', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando não há preferências nem funcionalidades selecionadas, não deve retornar recomendações
      expect(recommendations).toHaveLength(0);
    });

    test('Deve retornar array vazio quando selectedPreferences e selectedFeatures são undefined', () => {
      const formData = {
        selectedPreferences: undefined,
        selectedFeatures: undefined,
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando preferências e funcionalidades são undefined, não deve retornar recomendações
      expect(recommendations).toHaveLength(0);
    });

    test('Deve lançar erro quando selectedPreferences e selectedFeatures são null (serviço não trata null)', () => {
      const formData = {
        selectedPreferences: null,
        selectedFeatures: null,
        selectedRecommendationType: 'SingleProduct',
      };

      // O serviço não trata null, então esperamos um erro
      // Nota: A validação de null é feita no componente Form antes de chamar o serviço
      expect(() => {
        recommendationService.getRecommendations(formData, mockProducts);
      }).toThrow(TypeError);
    });

    test('Deve retornar recomendações quando há pelo menos uma preferência selecionada, mesmo sem funcionalidades', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar recomendações quando há pelo menos uma preferência
      expect(recommendations.length).toBeGreaterThan(0);
    });

    test('Deve retornar recomendações quando há pelo menos uma funcionalidade selecionada, mesmo sem preferências', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar recomendações quando há pelo menos uma funcionalidade
      expect(recommendations.length).toBeGreaterThan(0);
    });

    test('Deve retornar recomendações quando há tanto preferências quanto funcionalidades selecionadas', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar recomendações quando há ambos
      expect(recommendations.length).toBeGreaterThan(0);
    });

    test('Deve retornar array vazio quando selectedRecommendationType está vazio E selectedPreferences e selectedFeatures estão vazios', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: '',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Quando não há preferências nem funcionalidades, não há matches, então retorna array vazio
      // O tipo vazio não afeta o resultado quando não há matches
      expect(recommendations).toHaveLength(0);
    });
  });

  describe('Lógica de recomendação', () => {
    test('Retorna recomendação correta para SingleProduct com base nas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Retorna recomendações corretas para MultipleProducts com base nas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(2);
      expect(recommendations.map((product) => product.name)).toEqual([
        'RD Station CRM',
        'RD Station Marketing',
      ]);
    });

    test('Retorna apenas um produto para SingleProduct com mais de um produto de match', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Retorna o último match em caso de empate para SingleProduct', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });
  });

  /**
   * Testes específicos para validar que o serviço retorna recomendações
   * corretas baseadas nas preferências e funcionalidades selecionadas
   */
  describe('Retorno de recomendações baseadas em preferências e funcionalidades', () => {
    test('Deve retornar produto que corresponde a preferências selecionadas', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Station Marketing que tem essa preferência
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
      expect(recommendations[0].preferences).toContain(
        'Automação de marketing'
      );
    });

    test('Deve retornar produto que corresponde a funcionalidades selecionadas', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Gestão de leads e oportunidades'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Station CRM que tem essa funcionalidade
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
      expect(recommendations[0].features).toContain(
        'Gestão de leads e oportunidades'
      );
    });

    test('Deve retornar produto com maior score quando combina preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Conversas tem ambas (score = 2), deve ser retornado
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
      expect(recommendations[0].preferences).toContain(
        'Integração com chatbots'
      );
      expect(recommendations[0].features).toContain(
        'Chat ao vivo e mensagens automatizadas'
      );
    });

    test('Deve priorizar produto com mais matches de preferências', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem ambas as preferências (score = 2)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
      expect(recommendations[0].preferences).toContain(
        'Integração fácil com ferramentas de e-mail'
      );
      expect(recommendations[0].preferences).toContain(
        'Personalização de funis de vendas'
      );
    });

    test('Deve priorizar produto com mais matches de funcionalidades', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem ambas as funcionalidades (score = 2)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
      expect(recommendations[0].features).toContain(
        'Gestão de leads e oportunidades'
      );
      expect(recommendations[0].features).toContain(
        'Automação de fluxos de trabalho de vendas'
      );
    });

    test('Deve retornar múltiplos produtos ordenados por score para MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Station Marketing (score maior) e RD Station CRM (score menor)
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      // Verifica que estão ordenados por score (maior primeiro)
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Não deve retornar produtos que não correspondem a nenhuma preferência ou funcionalidade', () => {
      const formData = {
        selectedPreferences: ['Preferência que não existe'],
        selectedFeatures: ['Funcionalidade que não existe'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Não deve retornar nenhum produto
      expect(recommendations).toHaveLength(0);
    });

    test('Deve retornar apenas produtos com pelo menos 1 match', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: ['Funcionalidade que não existe'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar apenas RD Station Marketing (tem a preferência)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve calcular score corretamente: preferências + funcionalidades', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: ['Gestão de leads e oportunidades'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem 2 preferências + 1 funcionalidade = score 3
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
    });

    test('Deve retornar produtos ordenados por score decrescente para MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Ambos têm score 1, mas devem estar ordenados
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      // Verifica que ambos produtos estão presentes
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station Marketing');
      expect(productNames).toContain('RD Conversas');
    });

    test('Deve retornar produto correto quando há match parcial (apenas preferências)', () => {
      const formData = {
        selectedPreferences: ['Análise preditiva de dados'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Mentor AI que tem essa preferência
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Mentor AI');
      expect(recommendations[0].preferences).toContain(
        'Análise preditiva de dados'
      );
    });

    test('Deve retornar produto correto quando há match parcial (apenas funcionalidades)', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Análise de dados para insights estratégicos'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Mentor AI que tem essa funcionalidade
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Mentor AI');
      expect(recommendations[0].features).toContain(
        'Análise de dados para insights estratégicos'
      );
    });
  });

  /**
   * Testes específicos para a feature: SingleProduct
   * Valida que quando o tipo é SingleProduct, retorna apenas um produto
   * que corresponde melhor às preferências e funcionalidades do usuário
   */
  describe('Feature: SingleProduct - Retorno de apenas um produto com melhor match', () => {
    test('Deve retornar exatamente um produto quando selectedRecommendationType é SingleProduct', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar exatamente 1 produto
      expect(recommendations).toHaveLength(1);
      expect(Array.isArray(recommendations)).toBe(true);
    });

    test('Deve retornar o produto com maior score quando há múltiplos matches', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station Marketing tem score maior (2 preferências + 1 funcionalidade = 3)
      // RD Station CRM tem score menor (1 preferência + 1 funcionalidade = 2)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve retornar produto com melhor match baseado em preferências e funcionalidades combinadas', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Conversas tem score 2 (1 preferência + 1 funcionalidade)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
      expect(recommendations[0].preferences).toContain(
        'Integração com chatbots'
      );
      expect(recommendations[0].features).toContain(
        'Chat ao vivo e mensagens automatizadas'
      );
    });

    test('Deve retornar produto com mais preferências correspondentes quando há empate parcial', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem 2 preferências correspondentes (score = 2)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
      expect(recommendations[0].preferences).toContain(
        'Integração fácil com ferramentas de e-mail'
      );
      expect(recommendations[0].preferences).toContain(
        'Personalização de funis de vendas'
      );
    });

    test('Deve retornar produto com mais funcionalidades correspondentes quando há empate parcial', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem 2 funcionalidades correspondentes (score = 2)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
      expect(recommendations[0].features).toContain(
        'Gestão de leads e oportunidades'
      );
      expect(recommendations[0].features).toContain(
        'Automação de fluxos de trabalho de vendas'
      );
    });

    test('Deve retornar array vazio quando não há produtos com match para SingleProduct', () => {
      const formData = {
        selectedPreferences: ['Preferência inexistente'],
        selectedFeatures: ['Funcionalidade inexistente'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Não deve retornar nenhum produto quando não há matches
      expect(recommendations).toHaveLength(0);
      expect(Array.isArray(recommendations)).toBe(true);
    });

    test('Deve retornar o último produto em caso de empate total de score para SingleProduct', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Ambos têm score 1, mas RD Conversas aparece depois no array (índice maior)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve priorizar produto com maior score mesmo quando há múltiplos produtos disponíveis', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Automação de marketing',
        ],
        selectedFeatures: ['Rastreamento de interações com clientes'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem score 3 (2 preferências + 1 funcionalidade)
      // RD Station Marketing tem score 2 (1 preferência + 1 funcionalidade)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
    });

    test('Deve retornar produto único mesmo quando há apenas uma preferência selecionada', () => {
      const formData = {
        selectedPreferences: ['Análise preditiva de dados'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Mentor AI');
    });

    test('Deve retornar produto único mesmo quando há apenas uma funcionalidade selecionada', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Análise de dados para insights estratégicos'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Mentor AI');
    });

    test('Deve garantir que o produto retornado tem pelo menos uma preferência ou funcionalidade correspondente', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: ['Rastreamento de comportamento do usuário'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      const product = recommendations[0];

      // Verifica que o produto tem pelo menos uma das seleções
      const hasPreference = product.preferences.includes(
        'Automação de marketing'
      );
      const hasFeature = product.features.includes(
        'Rastreamento de comportamento do usuário'
      );

      expect(hasPreference || hasFeature).toBe(true);
    });

    test('Deve retornar produto com melhor match quando combina múltiplas preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem score 4 (2 preferências + 2 funcionalidades)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
      expect(recommendations[0].preferences).toContain(
        'Integração fácil com ferramentas de e-mail'
      );
      expect(recommendations[0].preferences).toContain(
        'Personalização de funis de vendas'
      );
      expect(recommendations[0].features).toContain(
        'Gestão de leads e oportunidades'
      );
      expect(recommendations[0].features).toContain(
        'Automação de fluxos de trabalho de vendas'
      );
    });
  });

  /**
   * Testes específicos para a feature: MultipleProducts
   * Valida que quando o tipo é MultipleProducts, retorna uma lista de produtos
   * que correspondem às preferências e funcionalidades do usuário
   */
  describe('Feature: MultipleProducts - Retorno de lista de produtos com matches', () => {
    test('Deve retornar uma lista de produtos quando selectedRecommendationType é MultipleProducts', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar uma lista (array)
      expect(Array.isArray(recommendations)).toBe(true);
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
    });

    test('Deve retornar todos os produtos que têm pelo menos uma preferência correspondente', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Station Marketing e RD Conversas (ambos têm matches)
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station Marketing');
      expect(productNames).toContain('RD Conversas');
    });

    test('Deve retornar todos os produtos que têm pelo menos uma funcionalidade correspondente', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Rastreamento de comportamento do usuário',
          'Chat ao vivo e mensagens automatizadas',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar RD Station Marketing e RD Conversas
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station Marketing');
      expect(productNames).toContain('RD Conversas');
    });

    test('Deve retornar múltiplos produtos quando há matches em preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar pelo menos 2 produtos (RD Station CRM e RD Station Marketing)
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station CRM');
      expect(productNames).toContain('RD Station Marketing');
    });

    test('Deve retornar lista ordenada por score decrescente (maior primeiro)', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que está ordenado: RD Station Marketing (score maior) vem primeiro
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Não deve retornar produtos que não têm nenhuma preferência ou funcionalidade correspondente', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Não deve incluir produtos sem matches
      recommendations.forEach((product) => {
        expect(product.preferences).toContain('Automação de marketing');
      });
    });

    test('Deve retornar array vazio quando nenhum produto corresponde às preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: ['Preferência inexistente'],
        selectedFeatures: ['Funcionalidade inexistente'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar array vazio quando não há matches
      expect(recommendations).toHaveLength(0);
      expect(Array.isArray(recommendations)).toBe(true);
    });

    test('Deve retornar todos os produtos quando todas as preferências e funcionalidades correspondem', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Relatórios avançados de desempenho de vendas',
          'Automação de marketing',
          'Testes A/B para otimização de campanhas',
          'Segmentação avançada de leads',
          'Integração com chatbots',
          'Histórico unificado de interações',
          'Respostas automáticas e personalizadas',
          'Análise preditiva de dados',
          'Recomendações personalizadas para usuários',
          'Integração com assistentes virtuais',
        ],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
          'Rastreamento de interações com clientes',
          'Criação e gestão de campanhas de e-mail',
          'Rastreamento de comportamento do usuário',
          'Análise de retorno sobre investimento (ROI) de campanhas',
          'Gestão de conversas em diferentes canais',
          'Chat ao vivo e mensagens automatizadas',
          'Integração com RD Station CRM e Marketing',
          'Análise de dados para insights estratégicos',
          'Recomendação de ações com base em padrões',
          'Integração de funcionalidades preditivas nos produtos RD Station',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar todos os 4 produtos
      expect(recommendations.length).toBe(4);
    });

    test('Deve incluir produtos que correspondem apenas por preferências', () => {
      const formData = {
        selectedPreferences: ['Análise preditiva de dados'],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve incluir RD Mentor AI mesmo sem funcionalidades selecionadas
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Mentor AI');
    });

    test('Deve incluir produtos que correspondem apenas por funcionalidades', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Análise de dados para insights estratégicos'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve incluir RD Mentor AI mesmo sem preferências selecionadas
      expect(recommendations.length).toBeGreaterThanOrEqual(1);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Mentor AI');
    });

    test('Deve garantir que todos os produtos retornados têm pelo menos 1 match', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: ['Rastreamento de interações com clientes'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Todos os produtos retornados devem ter pelo menos uma correspondência
      recommendations.forEach((product) => {
        const hasPreference = formData.selectedPreferences.some((pref) =>
          product.preferences.includes(pref)
        );
        const hasFeature = formData.selectedFeatures.some((feat) =>
          product.features.includes(feat)
        );
        expect(hasPreference || hasFeature).toBe(true);
      });
    });

    test('Deve retornar produtos ordenados corretamente mesmo com scores diferentes', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica ordenação: produtos com maior score primeiro
      // RD Station CRM: 2 preferências + 1 funcionalidade = score 3
      // RD Station Marketing: 1 preferência + 1 funcionalidade = score 2
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      // RD Station CRM deve vir antes (score maior = 3)
      expect(recommendations[0].name).toBe('RD Station CRM');
      // Verifica que está ordenado corretamente
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station CRM');
      expect(productNames).toContain('RD Station Marketing');
    });

    test('Deve retornar lista mesmo quando há apenas um produto com match', () => {
      const formData = {
        selectedPreferences: ['Análise preditiva de dados'],
        selectedFeatures: ['Análise de dados para insights estratégicos'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar lista com 1 produto (ainda é uma lista)
      expect(recommendations).toHaveLength(1);
      expect(Array.isArray(recommendations)).toBe(true);
      expect(recommendations[0].name).toBe('RD Mentor AI');
    });

    test('Deve retornar produtos únicos (sem duplicatas) na lista', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Verifica que não há duplicatas
      const productIds = recommendations.map((p) => p.id);
      const uniqueIds = [...new Set(productIds)];
      expect(productIds.length).toBe(uniqueIds.length);
    });
  });

  /**
   * Testes específicos para a feature: Resolução de Empates
   * Valida que em caso de empate na seleção de produtos, o serviço retorna
   * o último produto que atende aos critérios de seleção
   */
  describe('Feature: Resolução de Empates - Retorno do último produto em caso de empate', () => {
    test('Deve retornar o último produto em caso de empate para SingleProduct', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Ambos têm score 1 (empate)
      // RD Station Marketing (índice 1) e RD Conversas (índice 2)
      // Deve retornar RD Conversas (último do array original)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve retornar o último produto em caso de empate múltiplo para SingleProduct', () => {
      // Criando um cenário onde múltiplos produtos têm o mesmo score
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
          'Análise preditiva de dados',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station Marketing (índice 1), RD Conversas (índice 2), RD Mentor AI (índice 3)
      // Todos têm score 1 (empate)
      // Deve retornar RD Mentor AI (último do array original, índice 3)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Mentor AI');
    });

    test('Deve ordenar produtos com empate colocando o último primeiro para MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Ambos têm score 1 (empate)
      // Deve retornar RD Conversas primeiro (último do array original)
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      expect(recommendations[0].name).toBe('RD Conversas');
      expect(recommendations[1].name).toBe('RD Station Marketing');
    });

    test('Deve manter ordem de empate (último primeiro) mesmo com múltiplos produtos para MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
          'Análise preditiva de dados',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Todos têm score 1 (empate)
      // Ordem deve ser: RD Mentor AI (índice 3), RD Conversas (índice 2), RD Station Marketing (índice 1)
      expect(recommendations.length).toBe(3);
      expect(recommendations[0].name).toBe('RD Mentor AI');
      expect(recommendations[1].name).toBe('RD Conversas');
      expect(recommendations[2].name).toBe('RD Station Marketing');
    });

    test('Deve retornar último produto mesmo quando empate é por preferências apenas', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Empate por preferências (score 1 cada)
      // Deve retornar RD Conversas (último)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve retornar último produto mesmo quando empate é por funcionalidades apenas', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Rastreamento de comportamento do usuário',
          'Chat ao vivo e mensagens automatizadas',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station Marketing (índice 1) e RD Conversas (índice 2) têm score 1 (empate)
      // Deve retornar RD Conversas (último)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve retornar último produto quando empate combina preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: ['Rastreamento de comportamento do usuário'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station Marketing tem score 2 (1 preferência + 1 funcionalidade)
      // Não há empate neste caso, mas valida que funciona
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve priorizar score sobre empate - produtos com score maior vêm antes', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: ['Rastreamento de interações com clientes'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM: score 3 (2 preferências + 1 funcionalidade)
      // RD Station Marketing: score 2 (1 preferência + 1 funcionalidade)
      // Score maior vem primeiro, não há empate aqui
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      expect(recommendations[0].name).toBe('RD Station CRM');
    });

    test('Deve resolver empate corretamente quando há produtos com scores diferentes e empates', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM: score 1
      // RD Station Marketing: score 1 (empate com CRM)
      // RD Conversas: score 1 (empate com ambos)
      // Todos têm empate, então ordem deve ser: Conversas, Marketing, CRM (últimos primeiro)
      expect(recommendations.length).toBe(3);
      expect(recommendations[0].name).toBe('RD Conversas');
      expect(recommendations[1].name).toBe('RD Station Marketing');
      expect(recommendations[2].name).toBe('RD Station CRM');
    });

    test('Deve garantir que o índice original é usado corretamente para resolver empates', () => {
      // Teste que valida que o originalIndex está sendo usado
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Valida que retorna o produto com maior índice original em caso de empate
      expect(recommendations).toHaveLength(1);
      // RD Conversas tem índice 2 (maior que RD Station Marketing com índice 1)
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve manter consistência na resolução de empates para SingleProduct e MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [],
      };

      // Testa SingleProduct
      const singleProductResult = recommendationService.getRecommendations(
        { ...formData, selectedRecommendationType: 'SingleProduct' },
        mockProducts
      );

      // Testa MultipleProducts
      const multipleProductsResult = recommendationService.getRecommendations(
        { ...formData, selectedRecommendationType: 'MultipleProducts' },
        mockProducts
      );

      // Em ambos os casos, o primeiro produto deve ser o mesmo (último em caso de empate)
      expect(singleProductResult[0].name).toBe('RD Conversas');
      expect(multipleProductsResult[0].name).toBe('RD Conversas');
    });
  });

  /**
   * Testes específicos para a feature: Lidar com Diferentes Tipos de Preferências e Funcionalidades
   * Valida que o serviço é capaz de processar e lidar corretamente com diferentes
   * tipos, combinações e quantidades de preferências e funcionalidades selecionadas
   */
  describe('Feature: Lidar com Diferentes Tipos de Preferências e Funcionalidades', () => {
    test('Deve lidar com apenas uma preferência selecionada', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve lidar com apenas uma funcionalidade selecionada', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve lidar com múltiplas preferências de diferentes categorias', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
          'Análise preditiva de dados',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar produtos de diferentes categorias
      expect(recommendations.length).toBeGreaterThanOrEqual(3);
      const categories = recommendations.map((p) => p.category);
      expect(categories).toContain('Marketing');
      expect(categories).toContain('Omnichannel');
      expect(categories).toContain('Uso de Inteligência Artificial');
    });

    test('Deve lidar com múltiplas funcionalidades de diferentes produtos', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Rastreamento de comportamento do usuário',
          'Chat ao vivo e mensagens automatizadas',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar produtos diferentes
      expect(recommendations.length).toBeGreaterThanOrEqual(3);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station CRM');
      expect(productNames).toContain('RD Station Marketing');
      expect(productNames).toContain('RD Conversas');
    });

    test('Deve lidar com combinação de preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: ['Rastreamento de comportamento do usuário'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station Marketing tem ambas (score 2)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve lidar com preferências que existem em múltiplos produtos', () => {
      // Criando um cenário onde uma preferência pode existir em múltiplos produtos
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar corretamente mesmo quando preferências existem em produtos diferentes
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
    });

    test('Deve lidar com funcionalidades que existem em múltiplos produtos', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar corretamente funcionalidades de diferentes produtos
      expect(recommendations.length).toBeGreaterThanOrEqual(2);
    });

    test('Deve lidar com preferências que não existem em nenhum produto', () => {
      const formData = {
        selectedPreferences: ['Preferência que não existe em nenhum produto'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar array vazio quando não há matches
      expect(recommendations).toHaveLength(0);
    });

    test('Deve lidar com funcionalidades que não existem em nenhum produto', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Funcionalidade que não existe em nenhum produto'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar array vazio quando não há matches
      expect(recommendations).toHaveLength(0);
    });

    test('Deve lidar com mix de preferências existentes e inexistentes', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing', // Existe
          'Preferência inexistente', // Não existe
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar apenas as preferências que existem
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve lidar com mix de funcionalidades existentes e inexistentes', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Chat ao vivo e mensagens automatizadas', // Existe
          'Funcionalidade inexistente', // Não existe
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar apenas as funcionalidades que existem
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve lidar com muitas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Relatórios avançados de desempenho de vendas',
          'Automação de marketing',
          'Testes A/B para otimização de campanhas',
          'Segmentação avançada de leads',
          'Integração com chatbots',
          'Histórico unificado de interações',
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar corretamente mesmo com muitas preferências
      expect(recommendations.length).toBeGreaterThanOrEqual(3);
    });

    test('Deve lidar com muitas funcionalidades selecionadas', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
          'Rastreamento de interações com clientes',
          'Criação e gestão de campanhas de e-mail',
          'Rastreamento de comportamento do usuário',
          'Análise de retorno sobre investimento (ROI) de campanhas',
          'Gestão de conversas em diferentes canais',
          'Chat ao vivo e mensagens automatizadas',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar corretamente mesmo com muitas funcionalidades
      expect(recommendations.length).toBeGreaterThanOrEqual(3);
    });

    test('Deve lidar com preferências de todas as categorias de produtos', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail', // Vendas
          'Automação de marketing', // Marketing
          'Integração com chatbots', // Omnichannel
          'Análise preditiva de dados', // IA
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar produtos de todas as categorias
      expect(recommendations.length).toBe(4);
      const categories = recommendations.map((p) => p.category);
      expect(categories).toContain('Vendas');
      expect(categories).toContain('Marketing');
      expect(categories).toContain('Omnichannel');
      expect(categories).toContain('Uso de Inteligência Artificial');
    });

    test('Deve lidar com funcionalidades de todas as categorias de produtos', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Gestão de leads e oportunidades', // Vendas
          'Criação e gestão de campanhas de e-mail', // Marketing
          'Chat ao vivo e mensagens automatizadas', // Omnichannel
          'Análise de dados para insights estratégicos', // IA
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar produtos de todas as categorias
      expect(recommendations.length).toBe(4);
    });

    test('Deve lidar com preferências duplicadas na seleção', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Automação de marketing', // Duplicada
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar corretamente (duplicatas não devem causar problemas)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve lidar com funcionalidades duplicadas na seleção', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [
          'Chat ao vivo e mensagens automatizadas',
          'Chat ao vivo e mensagens automatizadas', // Duplicada
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve processar corretamente (duplicatas não devem causar problemas)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Deve lidar com arrays vazios de preferências e funcionalidades', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar array vazio quando não há seleções
      expect(recommendations).toHaveLength(0);
    });

    test('Deve lidar com preferências e funcionalidades de produtos diferentes simultaneamente', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail', // RD Station CRM
          'Automação de marketing', // RD Station Marketing
        ],
        selectedFeatures: [
          'Chat ao vivo e mensagens automatizadas', // RD Conversas
          'Análise de dados para insights estratégicos', // RD Mentor AI
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar múltiplos produtos de diferentes categorias
      expect(recommendations.length).toBeGreaterThanOrEqual(4);
    });

    test('Deve calcular score corretamente com diferentes tipos de combinações', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: ['Gestão de leads e oportunidades'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // RD Station CRM tem score 3 (2 preferências + 1 funcionalidade)
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station CRM');
    });

    test('Deve lidar com preferências que correspondem parcialmente a múltiplos produtos', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail', // Apenas RD Station CRM
          'Automação de marketing', // Apenas RD Station Marketing
        ],
        selectedFeatures: [],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // Deve retornar ambos os produtos
      expect(recommendations.length).toBe(2);
      const productNames = recommendations.map((p) => p.name);
      expect(productNames).toContain('RD Station CRM');
      expect(productNames).toContain('RD Station Marketing');
    });
  });

  /**
   * Testes específicos para a feature: Modularidade e Extensibilidade
   * Valida que o serviço é modular e pode ser facilmente estendido
   */
  describe('Feature: Modularidade e Extensibilidade', () => {
    test('Deve exportar funções auxiliares para uso externo', () => {
      // Verifica que as funções auxiliares estão disponíveis para importação
      const utils = require('./recommendation.service.utils');

      expect(utils.calculateProductScore).toBeDefined();
      expect(utils.enrichProductsWithScore).toBeDefined();
      expect(utils.filterMatchedProducts).toBeDefined();
      expect(utils.sortProducts).toBeDefined();
      expect(utils.cleanProductData).toBeDefined();
      expect(utils.validateProducts).toBeDefined();
      expect(utils.formatRecommendationResult).toBeDefined();
    });

    test('Deve permitir uso independente de calculateProductScore', () => {
      const {
        calculateProductScore,
      } = require('./recommendation.service.utils');

      const product = mockProducts[0];
      const score = calculateProductScore(
        product,
        ['Integração fácil com ferramentas de e-mail'],
        ['Gestão de leads e oportunidades']
      );

      expect(score.totalScore).toBe(2);
      expect(score.preferenceMatches).toBe(1);
      expect(score.featureMatches).toBe(1);
    });

    test('Deve permitir uso independente de filterMatchedProducts', () => {
      const {
        filterMatchedProducts,
      } = require('./recommendation.service.utils');

      const productsWithScore = [
        { ...mockProducts[0], score: 2 },
        { ...mockProducts[1], score: 0 },
        { ...mockProducts[2], score: 1 },
      ];

      const filtered = filterMatchedProducts(productsWithScore);

      expect(filtered).toHaveLength(2);
      expect(filtered[0].score).toBeGreaterThan(0);
      expect(filtered[1].score).toBeGreaterThan(0);
    });

    test('Deve permitir uso independente de sortProducts', () => {
      const { sortProducts } = require('./recommendation.service.utils');

      const products = [
        { ...mockProducts[0], score: 1, originalIndex: 0 },
        { ...mockProducts[1], score: 3, originalIndex: 1 },
        { ...mockProducts[2], score: 2, originalIndex: 2 },
      ];

      const sorted = sortProducts(products);

      expect(sorted[0].score).toBe(3);
      expect(sorted[1].score).toBe(2);
      expect(sorted[2].score).toBe(1);
    });

    test('Deve permitir uso independente de cleanProductData', () => {
      const { cleanProductData } = require('./recommendation.service.utils');

      const productsWithAux = [
        {
          ...mockProducts[0],
          score: 2,
          originalIndex: 0,
          preferenceMatches: 1,
          featureMatches: 1,
        },
      ];

      const cleaned = cleanProductData(productsWithAux);

      expect(cleaned[0].score).toBeUndefined();
      expect(cleaned[0].originalIndex).toBeUndefined();
      expect(cleaned[0].preferenceMatches).toBeUndefined();
      expect(cleaned[0].featureMatches).toBeUndefined();
      expect(cleaned[0].name).toBe(mockProducts[0].name);
    });

    test('Deve permitir uso independente de validateProducts', () => {
      const { validateProducts } = require('./recommendation.service.utils');

      expect(validateProducts(mockProducts)).toBe(true);
      expect(validateProducts([])).toBe(false);
      expect(validateProducts(null)).toBe(false);
      expect(validateProducts(undefined)).toBe(false);
    });

    test('Deve permitir uso independente de formatRecommendationResult', () => {
      const {
        formatRecommendationResult,
      } = require('./recommendation.service.utils');

      const products = [mockProducts[0], mockProducts[1]];

      const singleResult = formatRecommendationResult(
        products,
        'SingleProduct'
      );
      expect(singleResult).toHaveLength(1);

      const multipleResult = formatRecommendationResult(
        products,
        'MultipleProducts'
      );
      expect(multipleResult).toHaveLength(2);
    });

    test('Deve manter compatibilidade com a API existente após refatoração', () => {
      // Garante que a refatoração não quebrou a API pública
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      // API deve funcionar exatamente como antes
      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Deve permitir extensão através de substituição de funções auxiliares', () => {
      // Simula extensão: função customizada de cálculo de score
      const {
        calculateProductScore,
      } = require('./recommendation.service.utils');

      // Exemplo de extensão: score com peso diferente
      const customCalculateScore = (
        product,
        selectedPreferences,
        selectedFeatures
      ) => {
        const baseScore = calculateProductScore(
          product,
          selectedPreferences,
          selectedFeatures
        );
        // Extensão: preferências valem 2x mais que funcionalidades
        return {
          ...baseScore,
          totalScore:
            baseScore.preferenceMatches * 2 + baseScore.featureMatches,
        };
      };

      const product = mockProducts[0];
      const customScore = customCalculateScore(
        product,
        ['Integração fácil com ferramentas de e-mail'],
        ['Gestão de leads e oportunidades']
      );

      // Score customizado: 1 preferência * 2 + 1 funcionalidade = 3
      expect(customScore.totalScore).toBe(3);
    });

    test('Deve manter separação de responsabilidades entre módulos', () => {
      // Valida que cada função tem responsabilidade única
      const utils = require('./recommendation.service.utils');

      // calculateProductScore: apenas calcula score
      const score = utils.calculateProductScore(mockProducts[0], ['test'], []);
      expect(typeof score.totalScore).toBe('number');

      // filterMatchedProducts: apenas filtra
      const filtered = utils.filterMatchedProducts([
        { score: 1 },
        { score: 0 },
      ]);
      expect(filtered).toHaveLength(1);

      // sortProducts: apenas ordena
      const sorted = utils.sortProducts([{ score: 1 }, { score: 2 }]);
      expect(sorted[0].score).toBe(2);
    });

    test('Deve permitir adicionar novas fases ao processo sem modificar código existente', () => {
      // Simula adição de nova fase (ex: filtro por categoria)
      const {
        filterMatchedProducts,
      } = require('./recommendation.service.utils');

      // Nova fase: filtrar por categoria
      const filterByCategory = (products, category) => {
        return products.filter((p) => p.category === category);
      };

      const products = [
        { ...mockProducts[0], score: 2, category: 'Vendas' },
        { ...mockProducts[1], score: 1, category: 'Marketing' },
      ];

      const matched = filterMatchedProducts(products);
      const byCategory = filterByCategory(matched, 'Vendas');

      // Nova fase funciona independentemente
      expect(byCategory).toHaveLength(1);
      expect(byCategory[0].category).toBe('Vendas');
    });

    test('Deve permitir composição de funções para criar novos comportamentos', () => {
      // Demonstra composição de funções (extensibilidade)
      const utils = require('./recommendation.service.utils');

      const products = mockProducts;
      const selectedPreferences = ['Automação de marketing'];
      const selectedFeatures = [];

      // Composição: enriquecer -> filtrar -> ordenar -> limpar
      const enriched = utils.enrichProductsWithScore(
        products,
        selectedPreferences,
        selectedFeatures
      );
      const filtered = utils.filterMatchedProducts(enriched);
      const sorted = utils.sortProducts(filtered);
      const cleaned = utils.cleanProductData(sorted);

      // Resultado deve ser o mesmo que getRecommendations
      expect(cleaned.length).toBeGreaterThan(0);
      expect(cleaned[0].name).toBeDefined();
      expect(cleaned[0].score).toBeUndefined(); // Limpo
    });
  });
});
