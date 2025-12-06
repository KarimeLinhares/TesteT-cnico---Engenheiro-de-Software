/**
 * Componente Form
 *
 * Este componente gerencia o formulário de seleção de preferências e funcionalidades
 * para obter recomendações de produtos.
 *
 * Fluxo de funcionamento:
 * 1. Carrega produtos, preferências e funcionalidades disponíveis
 * 2. Gerencia o estado do formulário (seleções do usuário)
 * 3. Ao submeter, calcula as recomendações baseadas nas seleções
 * 4. Passa as recomendações para o componente pai (App) via callback
 */

import React, { useState } from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onRecommendationsChange, onLoadingChange }) {
  // Hook para carregar produtos, preferências e funcionalidades disponíveis
  const { preferences, features, products } = useProducts();

  // Hook para gerenciar o estado do formulário
  // Inicializa com arrays vazios e tipo de recomendação vazio
  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });

  // Estado para controlar mensagens de erro de validação
  const [errorMessage, setErrorMessage] = useState('');

  // Hook para obter a função de cálculo de recomendações
  const { getRecommendations } = useRecommendations(products);

  /**
   * Handler de submissão do formulário
   *
   * Quando o usuário submete o formulário:
   * 1. Previne o comportamento padrão (recarregar página)
   * 2. Valida se um tipo de recomendação foi selecionado
   * 3. Se válido, ativa o estado de loading e calcula as recomendações
   * 4. Passa as recomendações para o componente pai via callback
   * 5. Desativa o estado de loading
   *
   * @param {Event} e - Evento de submissão do formulário
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Limpa mensagens de erro anteriores
    setErrorMessage('');

    // Valida se um tipo de recomendação foi selecionado
    if (
      !formData.selectedRecommendationType ||
      formData.selectedRecommendationType === ''
    ) {
      setErrorMessage(
        'Por favor, selecione um tipo de recomendação antes de continuar.'
      );
      return;
    }

    // Valida se pelo menos uma preferência ou funcionalidade foi selecionada
    if (
      (!formData.selectedPreferences ||
        formData.selectedPreferences.length === 0) &&
      (!formData.selectedFeatures || formData.selectedFeatures.length === 0)
    ) {
      setErrorMessage(
        'Por favor, selecione pelo menos uma opção de Preferências ou Funcionalidades antes de continuar.'
      );
      return;
    }

    // Ativa o estado de loading
    if (onLoadingChange) {
      onLoadingChange(true);
    }

    // Simula um pequeno delay para mostrar o spinner
    // Em seguida, calcula as recomendações usando o serviço de recomendação
    setTimeout(() => {
      const dataRecommendations = getRecommendations(formData);

      // Atualiza as recomendações no componente pai (App)
      // Isso permite que o App atualize o estado e exiba as recomendações na RecommendationList
      if (onRecommendationsChange) {
        onRecommendationsChange(dataRecommendations);
      }

      // Desativa o estado de loading
      if (onLoadingChange) {
        onLoadingChange(false);
      }
    }, 1000);
  };

  return (
    <form className="form-column-1-container" onSubmit={handleSubmit}>
      <Preferences
        preferences={preferences}
        onPreferenceChange={(selected) => {
          handleChange('selectedPreferences', selected);
          // Limpa a mensagem de erro quando o usuário seleciona uma preferência
          if (errorMessage) {
            setErrorMessage('');
          }
        }}
      />
      <Features
        features={features}
        onFeatureChange={(selected) => {
          handleChange('selectedFeatures', selected);
          // Limpa a mensagem de erro quando o usuário seleciona uma funcionalidade
          if (errorMessage) {
            setErrorMessage('');
          }
        }}
      />
      <RecommendationType
        onRecommendationTypeChange={(selected) => {
          handleChange('selectedRecommendationType', selected);
          // Limpa a mensagem de erro quando o usuário seleciona um tipo
          if (errorMessage) {
            setErrorMessage('');
          }
        }}
      />
      {errorMessage && <div className="form-error-message">{errorMessage}</div>}
      <SubmitButton text="Obter recomendação" />
    </form>
  );
}

export default Form;
