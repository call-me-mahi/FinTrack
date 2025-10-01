

import React, { useState, useMemo } from 'react';
import type { Budget, Category, Transaction, User } from '../../types.ts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.tsx';
import { Button } from '../ui/Button.tsx';
import { Modal } from '../ui/Modal.tsx';
import { ProgressBar } from '../ui/ProgressBar.tsx';
import { EXPENSE_CATEGORIES } from '../../constants.ts';

interface BudgetsViewProps {
    budgets: Budget[];
    addBudget: (budget: Omit<Budget, 'id' | 'spent'>) => Promise<void>;
    transactions: Transaction[];
    currency: User['currency'];
}

const BudgetForm: React.FC<{
    onSubmit: (budget: Omit<Budget, 'id' | 'spent'>) => void;
    onClose: () => void;
    existingCategories: Category[];
}> = ({ onSubmit, onClose, existingCategories }) => {
    const [category, setCategory] = useState<Category>('Food');
    const [limit, setLimit] = useState('');

    const availableCategories = EXPENSE_CATEGORIES.filter(c => !existingCategories.includes(c));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ category, limit: parseFloat(limit) });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                <select value={category} onChange={e => setCategory(e.target.value as Category)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600">
                    {availableCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Monthly Limit</label>
                <input type="number" value={limit} onChange={e => setLimit(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit">Add Budget</Button>
            </div>
        </form>
    );
};

const formatCurrency = (amount: number, currency: User['currency']) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};

export const BudgetsView: React.FC<BudgetsViewProps> = ({ budgets, addBudget, transactions, currency }) => {
    const [isModalOpen, setModalOpen] = useState(false);

    const budgetsWithSpent = useMemo(() => {
        const currentMonth = new Date().getMonth();
        return budgets.map(budget => {
            const spent = transactions
                .filter(t => t.type === 'expense' && t.category === budget.category && new Date(t.date).getMonth() === currentMonth)
                .reduce((sum, t) => sum + t.amount, 0);
            return { ...budget, spent };
        });
    }, [budgets, transactions]);
    
    const totalBudgeted = useMemo(() => budgets.reduce((sum, b) => sum + b.limit, 0), [budgets]);
    const totalSpent = useMemo(() => budgetsWithSpent.reduce((sum, b) => sum + b.spent, 0), [budgetsWithSpent]);

    const handleAddBudget = async (budget: Omit<Budget, 'id' | 'spent'>) => {
        await addBudget(budget);
        setModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex justify-between items-center">
                    <CardTitle>Monthly Budgets</CardTitle>
                    <Button onClick={() => setModalOpen(true)}>Create Budget</Button>
                </CardHeader>
                <CardContent>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Budgeted</h4>
                            <p className="text-2xl font-semibold">{formatCurrency(totalBudgeted, currency)}</p>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Spent</h4>
                            <p className="text-2xl font-semibold">{formatCurrency(totalSpent, currency)}</p>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Remaining</h4>
                            <p className={`text-2xl font-semibold ${totalBudgeted - totalSpent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {formatCurrency(totalBudgeted - totalSpent, currency)}
                            </p>
                        </div>
                   </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {budgetsWithSpent.map(budget => (
                    <Card key={budget.id}>
                        <CardHeader>
                            <CardTitle>{budget.category}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <ProgressBar value={budget.spent} max={budget.limit} />
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">{formatCurrency(budget.spent, currency)} spent</span>
                                <span className="text-gray-500 dark:text-gray-400">of {formatCurrency(budget.limit, currency)}</span>
                            </div>
                            <div className="text-sm font-medium">
                                {budget.limit - budget.spent >= 0 ?
                                  `${formatCurrency(budget.limit - budget.spent, currency)} left` :
                                  `${formatCurrency(Math.abs(budget.limit - budget.spent), currency)} over`
                                }
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Create New Budget">
                <BudgetForm 
                    onSubmit={handleAddBudget} 
                    onClose={() => setModalOpen(false)} 
                    existingCategories={budgets.map(b => b.category)}
                />
            </Modal>
        </div>
    );
};