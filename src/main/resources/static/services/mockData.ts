
import type { User, Transaction, Budget, Goal } from '../types.ts';

export const MOCK_USER: User = {
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    currency: 'INR',
    avatarUrl: 'https://picsum.photos/seed/user1/100/100',
};

export const MOCK_TRANSACTIONS: Transaction[] = [
    { id: '1', date: '2024-07-20', amount: 250000, category: 'Salary', type: 'income', description: 'Monthly salary' },
    { id: '2', date: '2024-07-19', amount: 3500, category: 'Food', type: 'expense', description: 'Groceries from SuperMart' },
    { id: '3', date: '2024-07-18', amount: 7000, category: 'Shopping', type: 'expense', description: 'New clothes' },
    { id: '4', date: '2024-07-18', amount: 2000, category: 'Transport', type: 'expense', description: 'Petrol' },
    { id: '5', date: '2024-07-17', amount: 5500, category: 'Utilities', type: 'expense', description: 'Electricity bill' },
    { id: '6', date: '2024-07-16', amount: 50000, category: 'Investment', type: 'income', description: 'Stock dividend' },
    { id: '7', date: '2024-07-15', amount: 1200, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
    { id: '8', date: '2024-07-14', amount: 4000, category: 'Health', type: 'expense', description: 'Pharmacy' },
    { id: '9', date: '2024-07-10', amount: 15000, category: 'Shopping', type: 'expense', description: 'Headphones' },
    { id: '10', date: '2024-06-25', amount: 8000, category: 'Food', type: 'expense', description: 'Dinner with friends' },
];

export const MOCK_BUDGETS: Budget[] = [
    { id: '1', category: 'Food', limit: 20000, spent: 11500 },
    { id: '2', category: 'Shopping', limit: 25000, spent: 22000 },
    { id: '3', category: 'Transport', limit: 10000, spent: 2000 },
    { id: '4', category: 'Entertainment', limit: 8000, spent: 1200 },
];

export const MOCK_GOALS: Goal[] = [
    { id: '1', name: 'New Laptop', targetAmount: 120000, currentAmount: 60000, targetDate: '2024-12-31' },
    { id: '2', name: 'Vacation to Goa', targetAmount: 80000, currentAmount: 30000, targetDate: '2025-06-30' },
    { id: '3', name: 'Emergency Fund', targetAmount: 500000, currentAmount: 425000, targetDate: '2025-12-31' },
];