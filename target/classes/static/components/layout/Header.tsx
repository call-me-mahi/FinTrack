
import React from 'react';
import type { User } from '../../types.ts';
import { Button } from '../ui/Button.tsx';

interface HeaderProps {
    user: User;
    toggleSidebar: () => void;
    isSidebarOpen: boolean;
    onLogout: () => void;
}

const MenuIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

export const Header: React.FC<HeaderProps> = ({ user, toggleSidebar, isSidebarOpen, onLogout }) => {
    return (
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex justify-between items-center">
            <div className="flex items-center">
                 <button onClick={toggleSidebar} className="text-gray-500 dark:text-gray-400 focus:outline-none mr-4">
                    <MenuIcon className="h-6 w-6" />
                </button>
                <h1 className="text-xl font-semibold text-gray-800 dark:text-white hidden sm:block">
                    Welcome back, {user.name.split(' ')[0]}!
                </h1>
            </div>
            <div className="flex items-center space-x-4">
                <div className="relative">
                    <button className="flex items-center space-x-2">
                        <img className="h-10 w-10 rounded-full object-cover" src={user.avatarUrl} alt={user.name} />
                        <div className="hidden md:block text-left">
                            <div className="font-semibold text-gray-800 dark:text-white">{user.name}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                        </div>
                    </button>
                </div>
                <Button onClick={onLogout} variant="secondary" size="sm">Logout</Button>
            </div>
        </header>
    );
};