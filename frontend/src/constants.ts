import type { Category } from './types';

export const EXPENSE_CATEGORIES: Category[] = ['Food', 'Transport', 'Shopping', 'Utilities', 'Entertainment', 'Health', 'Other'];
export const INCOME_CATEGORIES: Category[] = ['Salary', 'Investment', 'Other'];

export const ALL_CATEGORIES: Category[] = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
