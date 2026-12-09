import api from './api';

export const getLeads = () => api.get('/leads');
export const getLeadById = (id) => api.get(`/leads/${id}`);
export const createLead = (data) => api.post('/leads', data);
export const updateLeadStatus = (id, status) => api.patch(`/leads/${id}/status`, { status });
export const assignLead = (id, assignedTo) => api.patch(`/leads/${id}/assign`, { assignedTo });