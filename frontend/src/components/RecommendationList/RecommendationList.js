import React from 'react';

function RecommendationList({ recommendations, isLoading }) {
  return (
    <div className="recommendation-list-container">
      <h2 className="recommendation-list-title ">Lista de Recomendações:</h2>

      {isLoading ? (
        <div className="recommendation-list-spinner-container">
          <div className="spinner-blue"></div>
        </div>
      ) : (
        <>
          {recommendations.length === 0 && (
            <p className="recommendation-list-default">
              Nenhuma recomendação encontrada.
            </p>
          )}

          <ul>
            {recommendations.map((recommendation, index) => (
              <li key={index} className="recommendation-list-text">
                {recommendation.name}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default RecommendationList;
