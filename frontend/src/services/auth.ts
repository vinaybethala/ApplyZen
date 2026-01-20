import api from './api';

export const startGoogleOAuth = () => {
    window.location.href = 'http://localhost:3000/api/auth/google';
};

export const startGitHubOAuth = () => {
    window.location.href = 'http://localhost:3000/api/auth/github';
};

export const handleAuthCallback = async (provider: 'google' | 'github', code: string) => {
    const response = await api.post(`/auth/${provider}/callback`, { code });
    return response.data;
};

export const getMe = async () => {
    const response = await api.get('/auth/me');
    return response.data.user;
}
