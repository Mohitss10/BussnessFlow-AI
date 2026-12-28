export const clientEnv = {
  apiUrl: (import.meta.env.VITE_API_URL || '').replace(/\/+$/, ''),
};
