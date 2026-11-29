import axios from 'axios';

// Jis address se app khuli hai (localhost ya PC ka LAN IP), usi host ke port 5000 par API dhoondo.
// Isi wajah se phone par bhi chalti hai. Production mein VITE_API_URL set karein.
export const API = import.meta.env.VITE_API_URL || `${location.protocol}//${location.hostname}:5000`;

const api = axios.create({ baseURL: `${API}/api`, withCredentials: true });

// Session expire ho jaye to login par bhej do
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const onAuthPage = ['/login', '/register', '/privacy'].includes(location.pathname);
    const isAuthCall = err.config?.url?.startsWith('/auth/');
    if (err.response?.status === 401 && !onAuthPage && !isAuthCall && err.config?.url !== '/users/profile') location.href = '/login';
    return Promise.reject(err);
  }
);

// Backend ke error se readable message aur field errors nikalna
export const getError = (err) => ({
  message: err.response?.data?.message || (err.request ? 'Cannot reach the server. Check your connection.' : 'Something went wrong. Please try again.'),
  fields: Object.fromEntries((err.response?.data?.errors || []).map((e) => [e.field, e.message])),
});

export default api;
