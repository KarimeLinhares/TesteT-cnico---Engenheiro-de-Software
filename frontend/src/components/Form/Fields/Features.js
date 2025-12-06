import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

/**
 * Componente Features - Gerencia a seleção de funcionalidades desejadas
 * @param {Array} features - Lista de todas as funcionalidades disponíveis
 * @param {Array} selectedFeatures - Lista de funcionalidades já selecionadas (opcional)
 * @param {Function} onFeatureChange - Callback chamado quando a seleção de funcionalidades muda
 */
function Features({ features, selectedFeatures = [], onFeatureChange }) {
  // Estado local que armazena as funcionalidades atualmente selecionadas
  const [currentFeatures, setCurrentFeatures] = useState(selectedFeatures);

  /**
   * Handler que gerencia a mudança de seleção de uma funcionalidade
   * Adiciona a funcionalidade se não estiver selecionada, ou remove se já estiver
   * @param {string} feature - Nome da funcionalidade que foi clicada
   */
  const handleFeatureChange = (feature) => {
    // Verifica se a funcionalidade já está selecionada e atualiza a lista
    const updatedFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter((pref) => pref !== feature) // Remove se já estiver selecionada
      : [...currentFeatures, feature]; // Adiciona se não estiver selecionada

    // Atualiza o estado local
    setCurrentFeatures(updatedFeatures);
    // Notifica o componente pai sobre a mudança
    onFeatureChange(updatedFeatures);
  };

  return (
    <div className="features-container">
      {/* Título da seção de funcionalidades */}
      <h2 className="features-title">Funcionalidades:</h2>
      {/* Lista de funcionalidades disponíveis para seleção */}
      <ul>
        {features.map((feature, index) => (
          <li key={index} className="mb-2">
            {/* Checkbox individual para cada funcionalidade */}
            <Checkbox
              value={feature}
              checked={currentFeatures.includes(feature)}
              onChange={() => handleFeatureChange(feature)}
              className="text-green-500"
            >
              {feature}
            </Checkbox>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Features;
