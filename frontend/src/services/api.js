import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Attach access token to every authenticated request.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Refresh expired access tokens automatically.
api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            localStorage.getItem('refresh') &&
            !originalRequest.url.includes('auth/login/') &&
            !originalRequest.url.includes('auth/token/refresh/')
        ) {
            originalRequest._retry = true;

            try {
                const refresh = localStorage.getItem('refresh');

                const response = await axios.post(
                    'http://127.0.0.1:8000/api/auth/token/refresh/',
                    { refresh }
                );

                localStorage.setItem('access', response.data.access);

                if (response.data.refresh) {
                    localStorage.setItem('refresh', response.data.refresh);
                }

                originalRequest.headers.Authorization =
                    `Bearer ${response.data.access}`;

                return api(originalRequest);

            } catch (refreshError) {
                localStorage.removeItem('access');
                localStorage.removeItem('refresh');

                window.location.href = '/login';

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;