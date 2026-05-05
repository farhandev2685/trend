// API Configuration for different environments
export const API_CONFIG = {
  development: {
    baseURL: '/api',
    target: 'https://blogist.mediagist.net',
    rewritePath: (path) => path.replace(/^\/api/, '/api/v2')
  },
  staging: {
    baseURL: 'https://blogist.mediagist.net/api/v2',
    target: null,
    rewritePath: (path) => path
  },
  production: {
    baseURL: 'https://blogist.mediagist.net/api/v2',
    target: null,
    rewritePath: (path) => path
  }
};

// Get current environment
export const getEnvironment = () => {
  const env = import.meta.env.MODE || 'development';
  return API_CONFIG[env] || API_CONFIG.development;
};

// API base URL for current environment
export const API_BASE_URL = getEnvironment().baseURL;
