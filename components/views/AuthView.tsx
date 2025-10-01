
import React from 'react';
import { LoginView } from './LoginView.tsx';
import { SignupView } from './SignupView.tsx';
import type { User } from '../../types.ts';

interface AuthViewProps {
    accountExists: boolean;
    onLogin: (email: string, password?: string) => void;
    onSignup: (signupData: Pick<User, 'name' | 'email' | 'password'>) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ accountExists, onLogin, onSignup }) => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
            {accountExists ? (
                <LoginView onLogin={onLogin} />
            ) : (
                <SignupView onSignup={onSignup} />
            )}
        </div>
    );
};