import React, { useState } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';

function App() {
  // Estado que armazena a lista de recomendações de produtos retornadas
  const [recommendations, setRecommendations] = useState([]);

  // Estado que controla se os dados estão sendo carregados (loading)
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handler que atualiza o estado de recomendações
   * Chamado quando o componente Form retorna novas recomendações
   * @param {Array} newRecommendations - Nova lista de recomendações
   */
  const handleRecommendationsChange = (newRecommendations) => {
    setRecommendations(newRecommendations);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Recomendador de Produtos RD Station</h1>
      <div className="form-container ">
        <div className="form-description-container">
          <p className="form-description-text">
            Bem-vindo ao Recomendador de Produtos RD Station. Aqui você pode
            encontrar uma variedade de produtos da RD Station, cada um projetado
            para atender às necessidades específicas do seu negócio. De CRM a
            Marketing, de Conversas a Inteligência Artificial, temos uma solução
            para ajudar você a alcançar seus objetivos. Use o formulário abaixo
            para selecionar suas preferências e funcionalidades desejadas e
            receba recomendações personalizadas de produtos que melhor atendam
            às suas necessidades.
          </p>
        </div>
        <div>
          <Form
            onRecommendationsChange={handleRecommendationsChange}
            onLoadingChange={setIsLoading}
          />
        </div>
        <div>
          <RecommendationList
            recommendations={recommendations}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
