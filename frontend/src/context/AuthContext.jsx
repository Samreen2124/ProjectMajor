import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const token = localStorage.getItem('access');

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get('auth/profile/');
                setUser(response.data);

            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const login = async (username, password) => {

        const response = await api.post('auth/login/', {
            username,
            password,
        });

        localStorage.setItem('access', response.data.access);
        localStorage.setItem('refresh', response.data.refresh);

        setUser(response.data.user);

        return response.data;
    };

    const register = async (userData) => {

        const response = await api.post(
            'auth/register/',
            userData
        );

        return response.data;
    };

    const logout = async () => {

        const refresh = localStorage.getItem('refresh');

        try {
            if (refresh) {
                await api.post('auth/logout/', { refresh });
            }
        } finally {
            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}