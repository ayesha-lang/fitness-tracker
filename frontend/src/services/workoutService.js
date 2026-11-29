import api from './api.js';

const d = (p) => p.then((r) => r.data.data);

export const listWorkouts = (params) => d(api.get('/workouts', { params }));
export const getWorkout = (id) => d(api.get(`/workouts/${id}`));
export const createWorkout = (body) => d(api.post('/workouts', body));
export const updateWorkout = (id, body) => d(api.put(`/workouts/${id}`, body));
export const deleteWorkout = (id) => api.delete(`/workouts/${id}`);
export const listExercises = (params) => d(api.get('/exercises', { params }));
