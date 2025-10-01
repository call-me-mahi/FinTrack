
import React, { useMemo } from 'react';
import type { Transaction, Budget, Goal, User } from '../../types.ts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.tsx';
import { ProgressBar } from '../ui/ProgressBar.tsx';

interface DashboardViewProps {
    transactions: Transaction[];
    budgets: Budget[];
    goals: Goal[];
    user: User;
}

const formatCurrency = (amount: number, currency: User['currency']) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(amount);
};

export const DashboardView: React.FC<DashboardViewProps> = ({ transactions, budgets, goals, user }) => {
    
    const financialSummary = useMemo(() => {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        const monthlyTransactions = transactions.filter(t => {
            const date = new Date(t.date);
            return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
        });

        const income = monthlyTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const expense = monthlyTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

        return { income, expense, balance: income - expense };
    }, [transactions]);

    const previousMonthSummary = useMemo(() => {
        const today = new Date();
        const prevMonthDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const prevMonth = prevMonthDate.getMonth();
        const prevMonthYear = prevMonthDate.getFullYear();

        const monthlyTransactions = transactions.filter(t => {
            const date = new Date(t.date);
            return date.getMonth() === prevMonth && date.getFullYear() === prevMonthYear;
        });

        const income = monthlyTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const expense = monthlyTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

        return { income, expense, balance: income - expense };
    }, [transactions]);

    const recentTransactions = useMemo(() => {
        return [...transactions]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 5);
    }, [transactions]);
    
    const budgetsWithSpent = useMemo(() => {
        const currentMonth = new Date().getMonth();
        return budgets.map(budget => {
            const spent = transactions
                .filter(t => t.type === 'expense' && t.category === budget.category && new Date(t.date).getMonth() === currentMonth)
                .reduce((sum, t) => sum + t.amount, 0);
            return { ...budget, spent };
        });
    }, [budgets, transactions]);


    return (
        <div className="space-y-6">
            {/* Financial Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Income (This Month)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-green-500">{formatCurrency(financialSummary.income, user.currency)}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Total Expenses (This Month)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-red-500">{formatCurrency(financialSummary.expense, user.currency)}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Balance (This Month)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className={`text-3xl font-bold ${financialSummary.balance >= 0 ? 'text-blue-500' : 'text-yellow-500'}`}>
                            {formatCurrency(financialSummary.balance, user.currency)}
                        </p>
                    </CardContent>
                </Card>
            </div>
            
            {/* Previous Month Summary */}
            <Card>
                <CardHeader>
                    <CardTitle>Previous Month Summary</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="bg-gray-50 dark:bg-gray-900/50">
                            <CardHeader><CardTitle className="text-base">Income</CardTitle></CardHeader>
                            <CardContent><p className="text-2xl font-bold text-green-500">{formatCurrency(previousMonthSummary.income, user.currency)}</p></CardContent>
                        </Card>
                        <Card className="bg-gray-50 dark:bg-gray-900/50">
                            <CardHeader><CardTitle className="text-base">Expenses</CardTitle></CardHeader>
                            <CardContent><p className="text-2xl font-bold text-red-500">{formatCurrency(previousMonthSummary.expense, user.currency)}</p></CardContent>
                        </Card>
                        <Card className="bg-gray-50 dark:bg-gray-900/50">
                            <CardHeader><CardTitle className="text-base">Balance</CardTitle></CardHeader>
                            <CardContent><p className={`text-2xl font-bold ${previousMonthSummary.balance >= 0 ? 'text-blue-500' : 'text-yellow-500'}`}>{formatCurrency(previousMonthSummary.balance, user.currency)}</p></CardContent>
                        </Card>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Transactions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                            {recentTransactions.map(t => (
                                <li key={t.id} className="py-3 flex justify-between items-center">
                                    <div>
                                        <p className="font-medium">{t.description}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{t.category} &bull; {new Date(t.date).toLocaleDateString()}</p>
                                    </div>
                                    <p className={`font-semibold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, user.currency)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Budgets Overview */}
                <Card>
                    <CardHeader>
                        <CardTitle>Budgets Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {budgetsWithSpent.slice(0, 4).map(budget => (
                            <div key={budget.id}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-base font-medium text-gray-700 dark:text-gray-300">{budget.category}</span>
                                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{formatCurrency(budget.spent, user.currency)} / {formatCurrency(budget.limit, user.currency)}</span>
                                </div>
                                <ProgressBar value={budget.spent} max={budget.limit} />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
            
            {/* Savings Goals */}
            <Card>
                <CardHeader>
                    <CardTitle>Savings Goals</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {goals.map(goal => (
                        <div key={goal.id}>
                            <h4 className="font-semibold mb-2">{goal.name}</h4>
                            <ProgressBar value={goal.currentAmount} max={goal.targetAmount} colorClass="bg-blue-500" />
                             <div className="flex justify-between text-sm mt-1">
                                <span>{formatCurrency(goal.currentAmount, user.currency)}</span>
                                <span className="text-gray-500 dark:text-gray-400">{formatCurrency(goal.targetAmount, user.currency)}</span>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

        </div>
    );
};