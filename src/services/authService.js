import API_CONFIG from '../config/api';

const getApiUrl = () => `${API_CONFIG.getBaseURL()}/auth`;

export const authService = {
  verifyCi: async (ci) => {
    try {
      const response = await fetch(`${getApiUrl()}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ci })
      });
      return await response.json();
    } catch (error) {
      console.error('Error verifying CI', error);
      return { success: false, message: 'Error de red' };
    }
  }
};
