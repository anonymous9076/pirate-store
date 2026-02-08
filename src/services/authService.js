import api from '../config/api';

export const authService = {
    // User login
    login: async (email, password) => {
        const response = await api.post('/user/login', { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    // User registration
    register: async (userData) => {
        const response = await api.post('/user/register', userData);
        return response.data;
    },

    // Verify OTP
    verifyOTP: async (email, otp) => {
        const response = await api.post('/user/verify-otp', { email, otp });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    // Resend OTP
    resendOTP: async (email) => {
        const response = await api.post('/user/resend-otp', { email });
        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    // Get current user
    getCurrentUser: async () => {
        const response = await api.get('/user/userinfo');
        return response.data;
    },

    // Check if user is authenticated
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    // Get stored user data
    getStoredUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Forgot password
    forgotPassword: async (email) => {
        const response = await api.post('/user/forgot-password', { email });
        return response.data;
    },

    // Reset password
    resetPassword: async (email, newPassword) => {
        const response = await api.post('/user/reset-password', { email, newPassword });
        return response.data;
    },
};
