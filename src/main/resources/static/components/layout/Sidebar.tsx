
import React from 'react';
import { View } from '../../types.ts';

interface SidebarProps {
    currentView: View;
    setCurrentView: (view: View) => void;
    isOpen: boolean;
    setOpen: (isOpen: boolean) => void;
}

interface NavItemProps {
    view: View;
    label: string;
    // Fix: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
    icon: React.ReactElement;
    currentView: View;
    setCurrentView: (view: View) => void;
    isSidebarOpen: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ view, label, icon, currentView, setCurrentView, isSidebarOpen }) => {
    const isActive = currentView === view;
    return (
        <li
            onClick={() => setCurrentView(view)}
            className={`flex items-center py-3 px-4 my-1 rounded-lg cursor-pointer transition-colors duration-200
            ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
        >
            {icon}
            {isSidebarOpen && <span className="ml-3 font-medium">{label}</span>}
        </li>
    );
};

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen, setOpen }) => {
    const navItems = [
        { view: View.Dashboard, label: 'Dashboard', icon: <DashboardIcon /> },
        { view: View.Transactions, label: 'Transactions', icon: <TransactionsIcon /> },
        { view: View.Budgets, label: 'Budgets', icon: <BudgetsIcon /> },
        { view: View.Goals, label: 'Savings Goals', icon: <GoalsIcon /> },
        { view: View.Reports, label: 'Reports', icon: <ReportsIcon /> },
        { view: View.Profile, label: 'Profile', icon: <ProfileIcon /> },
    ];
    
    return (
        <aside className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-800 shadow-lg z-10
            transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
            <div className="flex items-center justify-between p-4 h-16 border-b dark:border-gray-700">
                {isOpen && <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">FinTrack</h2>}
                <button onClick={() => setOpen(!isOpen)} className="text-gray-500 dark:text-gray-400 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                    {isOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                </button>
            </div>
            <nav className="mt-6">
                <ul>
                    {navItems.map(item => (
                        <NavItem key={item.view} {...item} currentView={currentView} setCurrentView={setCurrentView} isSidebarOpen={isOpen} />
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

// SVG Icons
const DashboardIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>;
const TransactionsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h.01M12 7h.01M16 7h.01M9 17h6M9 14h6m2 4h1a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2h1"></path></svg>;
const BudgetsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 8h6m-5 4h4m5 6H5a2 2 0 01-2-2V8a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2z"></path></svg>;
const GoalsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"></path></svg>;
const ReportsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>;
const ProfileIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>;
const ChevronLeftIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>;
const ChevronRightIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>;