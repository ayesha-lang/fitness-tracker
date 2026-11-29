import api from './api.js';

const d = (p) => p.then((r) => r.data.data);

export const listProgress = (params) => d(api.get('/progress', { params }));
export const createProgress = (body) => d(api.post('/progress', body));
export const deleteProgress = (id) => api.delete(`/progress/${id}`);

export const listGoals = () => d(api.get('/goals'));
export const createGoal = (body) => d(api.post('/goals', body));
export const updateGoal = (id, body) => d(api.put(`/goals/${id}`, body));
export const deleteGoal = (id) => api.delete(`/goals/${id}`);

export const getDashboard = () => d(api.get('/dashboard'));
export const getAnalytics = (days) => d(api.get('/analytics', { params: { days } }));
export const getReport = (from, to) => d(api.get('/reports/summary', { params: { from, to } }));
export const downloadCsv = async (type, from, to) => {
  const r = await api.get('/reports/export', { params: { type, from, to }, responseType: 'blob' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(r.data);
  a.download = `${type}-${from}-to-${to}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
};

export const listNotifications = () => d(api.get('/notifications'));
export const markRead = (id) => api.put(`/notifications/${id}/read`);
export const markAllRead = () => api.put('/notifications/read-all');
export const deleteNotification = (id) => api.delete(`/notifications/${id}`);
