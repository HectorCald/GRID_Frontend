import API_CONFIG from '../config/api';

const getApiUrl = () => `${API_CONFIG.getBaseURL()}/registros`;

export const registrosService = {
  createRegistro: async (registroData) => {
    try {
      const response = await fetch(getApiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registroData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error creando registro', error);
      return { success: false, message: 'Error de red' };
    }
  },
  
  getRegistros: async (page = 1, limit = 20, filters = {}) => {
    try {
      const queryParams = new URLSearchParams({ page, limit });
      if (filters.searchTerm) queryParams.append('searchTerm', filters.searchTerm);
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.desde) queryParams.append('desde', filters.desde);
      if (filters.hasta) queryParams.append('hasta', filters.hasta);

      const response = await fetch(`${getApiUrl()}?${queryParams.toString()}`);
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo registros', error);
      return { success: false, message: 'Error de red', registros: [], total: 0 };
    }
  }
};
