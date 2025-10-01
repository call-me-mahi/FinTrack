export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Food' 
  | 'Transport' 
  | 'Shopping' 
  | 'Utilities' 
  | 'Entertainment' 
  | 'Health' 
  | 'Salary' 
  | 'Investment' 
  | 'Other';

export interface User {
  name: string;
  email: string;
  password?: string;
  currency: 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY';
  avatarUrl: string;
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
}

export interface Budget {
  id: string;
  category: Category;
  limit: number;
  spent: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string; // YYYY-MM-DD
}

export enum View {
  Dashboard = 'Dashboard',
  Transactions = 'Transactions',
  Budgets = 'Budgets',
  Goals = 'Goals',
  Reports = 'Reports',
  Profile = 'Profile',
}
