

import React, { useState, useMemo } from 'react';
import type { Transaction, TransactionType, Category, User } from '../../types.ts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.tsx';
import { Button } from '../ui/Button.tsx';
import { Modal } from '../ui/Modal.tsx';
import { ALL_CATEGORIES, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../constants.ts';

interface TransactionsViewProps {
    transactions: Transaction[];
    addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
    updateTransaction: (transaction: Transaction) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    currency: User['currency'];
}

const TransactionForm: React.FC<{
    onSubmit: (transaction: Omit<Transaction, 'id'> | Transaction) => void;
    onClose: () => void;
    initialData?: Transaction | null;
}> = ({ onSubmit, onClose, initialData }) => {
    const [type, setType] = useState<TransactionType>(initialData?.type || 'expense');
    const [amount, setAmount] = useState<string>(initialData?.amount.toString() || '');
    const [category, setCategory] = useState<Category>(initialData?.category || 'Food');
    const [date, setDate] = useState<string>(initialData?.date || new Date().toISOString().split('T')[0]);
    const [description, setDescription] = useState<string>(initialData?.description || '');

    const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const transactionData = {
            amount: parseFloat(amount),
            category,
            date,
            description,
            type,
        };

        if (initialData) {
            onSubmit({ ...initialData, ...transactionData });
        } else {
            onSubmit(transactionData);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Type</label>
                <select value={type} onChange={e => { setType(e.target.value as TransactionType); setCategory(e.target.value === 'expense' ? 'Food' : 'Salary') }} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Amount</label>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                <select value={category} onChange={e => setCategory(e.target.value as Category)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600">
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit">{initialData ? 'Update' : 'Add'} Transaction</Button>
            </div>
        </form>
    );
};

const formatCurrency = (amount: number, currency: User['currency']) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};


export const TransactionsView: React.FC<TransactionsViewProps> = ({ transactions, addTransaction, updateTransaction, deleteTransaction, currency }) => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
    const [filter, setFilter] = useState({ type: 'all', category: 'all', dateRange: '' });

    const handleAdd = async (transaction: Omit<Transaction, 'id'>) => {
        await addTransaction(transaction);
        setModalOpen(false);
    };

    const handleUpdate = async (transaction: Transaction) => {
        await updateTransaction(transaction);
        setModalOpen(false);
        setEditingTransaction(null);
    };

    const openEditModal = (transaction: Transaction) => {
        setEditingTransaction(transaction);
        setModalOpen(true);
    };

    const filteredTransactions = useMemo(() => {
        return transactions.filter(t => {
            const typeMatch = filter.type === 'all' || t.type === filter.type;
            const categoryMatch = filter.category === 'all' || t.category === filter.category;
            // Date range filter can be implemented here
            return typeMatch && categoryMatch;
        });
    }, [transactions, filter]);
    
    const handleExport = () => {
        const headers = ["ID", "Date", "Amount", "Category", "Type", "Description"];
        const csvRows = [
            headers.join(','),
            ...filteredTransactions.map(t => [t.id, t.date, t.amount, t.category, t.type, `"${t.description.replace(/"/g, '""')}"`].join(','))
        ];
        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'transactions.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <Card>
            <CardHeader className="flex justify-between items-center">
                <CardTitle>All Transactions</CardTitle>
                <div className="flex items-center space-x-2">
                    <Button onClick={handleExport} variant="secondary" size="sm">Export CSV</Button>
                    <Button onClick={() => { setEditingTransaction(null); setModalOpen(true); }}>Add Transaction</Button>
                </div>
            </CardHeader>
            <CardContent>
                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Type</label>
                        <select onChange={(e) => setFilter(f => ({ ...f, type: e.target.value }))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600">
                            <option value="all">All</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                        <select onChange={(e) => setFilter(f => ({ ...f, category: e.target.value }))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600">
                            <option value="all">All</option>
                            {ALL_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date Range</label>
                        <input type="date" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                </div>

                {/* Transaction Table */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Description</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredTransactions.map(t => (
                                <tr key={t.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(t.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{t.description}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{t.category}</td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-semibold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>{formatCurrency(t.amount, currency)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                        <Button variant="ghost" size="sm" onClick={() => openEditModal(t)}>Edit</Button>
                                        <Button variant="danger" size="sm" onClick={async () => await deleteTransaction(t.id)}>Delete</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title={editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}>
                <TransactionForm
                    onSubmit={async (data) => {
                        if ('id' in data) {
                             await handleUpdate(data as Transaction);
                        } else {
                            await handleAdd(data as Omit<Transaction, 'id'>);
                        }
                    }}
                    onClose={() => setModalOpen(false)}
                    initialData={editingTransaction}
                />
            </Modal>
        </Card>
    );
};