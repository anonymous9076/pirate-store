import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/authService';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

// Get current user
export const useCurrentUser = () => {
    return useQuery({
        queryKey: ['user', 'current'],
        queryFn: () => authService.getCurrentUser(),
        enabled: authService.isAuthenticated(),
        staleTime: 10 * 60 * 1000, // 10 minutes
        retry: false,
    });
};

// Login mutation
export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ email, password }) => authService.login(email, password),
        onSuccess: (data) => {
            // Set user data in cache
            queryClient.setQueryData(['user', 'current'], data.user);
            // Invalidate cart to fetch user's cart
            queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success(`Welcome back, ${data.user.name}!`);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Login failed');
        }
    });
};

// Register mutation
export const useRegister = () => {
    return useMutation({
        mutationFn: (userData) => authService.register(userData),
        onSuccess: () => {
            toast.success('Registration successful! Please login.');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Registration failed');
        }
    });
};

// Verify OTP mutation
export const useVerifyOTP = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ email, otp }) => authService.verifyOTP(email, otp),
        onSuccess: (data) => {
            queryClient.setQueryData(['user', 'current'], data.user);
            queryClient.invalidateQueries({ queryKey: ['cart'] });
        },
    });
};

// Resend OTP mutation
export const useResendOTP = () => {
    return useMutation({
        mutationFn: (email) => authService.resendOTP(email),
    });
};

// Logout mutation
export const useLogout = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => {
            authService.logout();
            return Promise.resolve();
        },
        onSuccess: () => {
            // Clear all cached data
            queryClient.clear();
            toast.success('Logged out successfully');
        },
        onError: () => {
            toast.error('Logout failed');
        }
    });
};

// Forgot password mutation
export const useForgotPassword = () => {
    return useMutation({
        mutationFn: (email) => authService.forgotPassword(email),
    });
};

// Reset password mutation
export const useResetPassword = () => {
    return useMutation({
        mutationFn: ({ email, newPassword }) =>
            authService.resetPassword(email, newPassword),
    });
};

// Custom hook for auth state
export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(
        authService.isAuthenticated()
    );
    const [user, setUser] = useState(authService.getStoredUser());

    useEffect(() => {
        // Listen for storage changes (logout in another tab)
        const handleStorageChange = () => {
            setIsAuthenticated(authService.isAuthenticated());
            setUser(authService.getStoredUser());
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    return {
        isAuthenticated,
        user,
    };
};
