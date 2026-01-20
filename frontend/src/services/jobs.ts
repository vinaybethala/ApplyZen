import api from './api';

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    status: string;
    matchScore: number;
    whyMatch?: string;
    summary?: string;
    description: string;
}

export const getJobs = async (status?: string) => {
    const params = status ? { status } : {};
    const response = await api.get('/jobs', { params });
    return response.data.data;
};

export const getJobById = async (id: string) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data.data;
};

export const updateJobStatus = async (id: string, status: string) => {
    const response = await api.patch(`/jobs/${id}`, { status });
    return response.data.data;
};

export const createJob = async (data: any) => {
    const response = await api.post('/jobs', data);
    return response.data.data;
};
