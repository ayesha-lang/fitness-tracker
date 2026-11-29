import api from './api.js';

const d = (p) => p.then((r) => r.data.data);

export const getDay = (date) => d(api.get('/nutrition', { params: { date } }));
export const getHistory = (days) => d(api.get('/nutrition/history', { params: { days } }));
export const searchFoods = (q) => d(api.get('/nutrition/foods', { params: { q } }));
export const addFood = (body) => d(api.post('/nutrition', body));
export const deleteFood = (id) => api.delete(`/nutrition/${id}`);
