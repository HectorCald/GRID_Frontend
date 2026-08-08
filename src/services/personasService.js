import API_CONFIG from '../config/api';

const getApiUrl = () => `${API_CONFIG.getBaseURL()}/personas`;

export const personasService = {
  createPersona: async (personaData) => {
    try {
      const response = await fetch(getApiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(personaData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error creando persona', error);
      return { success: false, message: 'Error de red' };
    }
  },
  
  getPersonas: async (page = 1, limit = 20, filters = {}) => {
    try {
      const queryParams = new URLSearchParams({ page, limit });
      if (filters.searchTerm) queryParams.append('searchTerm', filters.searchTerm);
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.field) queryParams.append('field', filters.field);
      
      const response = await fetch(`${getApiUrl()}?${queryParams.toString()}`);
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo personas', error);
      return { success: false, message: 'Error de red', personas: [], total: 0 };
    }
  },

  updatePersona: async (id, personaData) => {
    try {
      const response = await fetch(`${getApiUrl()}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(personaData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error actualizando persona', error);
      return { success: false, message: 'Error de red' };
    }
  },

  deletePersona: async (id) => {
    try {
      const response = await fetch(`${getApiUrl()}/${id}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error eliminando persona', error);
      return { success: false, message: 'Error de red' };
    }
  }
};
