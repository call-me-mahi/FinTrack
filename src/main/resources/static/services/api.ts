
/**
 * Simulated Backend API
 *
 * This file mimics a real backend server by using the browser's localStorage.
 * It allows the frontend to function fully for development and testing purposes.
 * All functions here are `async` and have a small delay to simulate real network requests.
 *
 * When you build a real backend, you will replace the logic in these functions
 * with `fetch` calls to your server endpoints (e.g., `fetch('/api/transactions')`).
 */
import type { User, Transaction, Budget, Goal } from '../types.ts';
import { MOCK_TRANSACTIONS, MOCK_BUDGETS, MOCK_GOALS } from './mockData.ts';

// This is a mock API service that uses localStorage to simulate a backend.
// It's designed to be easily replaced with real HTTP requests (e.g., using fetch).
// A short delay is added to simulate network latency.
const API_DELAY = 300;

const simulateApi = <T>(data: T): Promise<T> => {
    return new Promise(resolve => {
        setTimeout(() => resolve(data), API_DELAY);
    });
};

// --- Utilities ---
const getFromStorage = <T>(key: string, defaultValue: T): T => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        return defaultValue;
    }
};

const saveToStorage = <T>(key: string, data: T) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// --- Authentication ---
export const login = async (email: string, password?: string): Promise<User> => {
    const user = getFromStorage<User | null>('fintech-user', null);
    if (user && user.email === email && user.password === password) {
        saveToStorage('fintech-auth', true);
        return simulateApi(user);
    }
    throw new Error("Invalid email or password.");
};

export const signup = async (signupData: Pick<User, 'name' | 'email' | 'password'>): Promise<User> => {
    if (getFromStorage('fintech-user', null)) {
        throw new Error("An account already exists.");
    }
    const newUser: User = {
        ...signupData,
        currency: 'INR',
        avatarUrl: `https://i.pravatar.cc/150?u=${signupData.email}`
    };
    saveToStorage('fintech-user', newUser);
    saveToStorage('fintech-transactions', MOCK_TRANSACTIONS);
    saveToStorage('fintech-budgets', MOCK_BUDGETS);
    saveToStorage('fintech-goals', MOCK_GOALS);
    saveToStorage('fintech-auth', true);
    return simulateApi(newUser);
};

export const logout = async (): Promise<void> => {
    saveToStorage('fintech-auth', false);
    return simulateApi(undefined);
};

export const getAuthenticatedUser = async (): Promise<User | null> => {
    const isAuthenticated = getFromStorage<boolean>('fintech-auth', false);
    if (!isAuthenticated) return simulateApi(null);
    
    const user = getFromStorage<User | null>('fintech-user', null);
    return simulateApi(user);
};

export const checkAccountExists = async (): Promise<boolean> => {
    const user = getFromStorage<User | null>('fintech-user', null);
    return simulateApi(!!user);
};

// --- Data ---
export const getTransactions = async (): Promise<Transaction[]> => simulateApi(getFromStorage<Transaction[]>('fintech-transactions', []));
export const getBudgets = async (): Promise<Budget[]> => simulateApi(getFromStorage<Budget[]>('fintech-budgets', []));
export const getGoals = async (): Promise<Goal[]> => simulateApi(getFromStorage<Goal[]>('fintech-goals', []));

export const addTransaction = async (transaction: Omit<Transaction, 'id'>): Promise<Transaction> => {
    const transactions = await getTransactions();
    const newTransaction = { ...transaction, id: new Date().toISOString() };
    saveToStorage('fintech-transactions', [newTransaction, ...transactions]);
    return simulateApi(newTransaction);
};

export const updateTransaction = async (updatedTransaction: Transaction): Promise<Transaction> => {
    const transactions = await getTransactions();
    const updated = transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t);
    saveToStorage('fintech-transactions', updated);
    return simulateApi(updatedTransaction);
};

export const deleteTransaction = async (id: string): Promise<void> => {
    const transactions = await getTransactions();
    saveToStorage('fintech-transactions', transactions.filter(t => t.id !== id));
    return simulateApi(undefined);
};

export const addBudget = async (budget: Omit<Budget, 'id' | 'spent'>): Promise<Budget> => {
    const budgets = await getBudgets();
    const newBudget = { ...budget, id: new Date().toISOString(), spent: 0 };
    saveToStorage('fintech-budgets', [...budgets, newBudget]);
    return simulateApi(newBudget);
};

export const addGoal = async (goal: Omit<Goal, 'id' | 'currentAmount'>): Promise<Goal> => {
    const goals = await getGoals();
    const newGoal = { ...goal, id: new Date().toISOString(), currentAmount: 0 };
    saveToStorage('fintech-goals', [...goals, newGoal]);
    return simulateApi(newGoal);
};

export const updateUser = async (user: User): Promise<User> => {
    saveToStorage('fintech-user', user);
    return simulateApi(user);
}