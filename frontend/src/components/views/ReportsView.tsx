import React, { useMemo } from 'react';
import type { Transaction, User } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface ReportsViewProps {
    transactions: Transaction[];
    currency: User['currency'];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#FF5733'];

const formatCurrency = (amount: number, currency: User['currency']) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};


export const ReportsView: React.FC<ReportsViewProps> = ({ transactions, currency }) => {

    const expenseByCategory = useMemo(() => {
        const expenseMap = new Map<string, number>();
        transactions
            .filter(t => t.type === 'expense')
            .forEach(t => {
                expenseMap.set(t.category, (expenseMap.get(t.category) || 0) + t.amount);
            });
        return Array.from(expenseMap.entries()).map(([name, value]) => ({ name, value }));
    }, [transactions]);
    
    const incomeVsExpenseData = useMemo(() => {
        const dataMap: { [key: string]: { income: number, expense: number, date: Date } } = {};
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        
        transactions.forEach(t => {
            const date = new Date(t.date);
            const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
            const monthKey = firstDayOfMonth.toISOString();

            if (!dataMap[monthKey]) {
                dataMap[monthKey] = { income: 0, expense: 0, date: firstDayOfMonth };
            }
            if (t.type === 'income') {
                dataMap[monthKey].income += t.amount;
            } else {
                dataMap[monthKey].expense += t.amount;
            }
        });

        return Object.values(dataMap)
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(-12)
            .map((data) => {
                const year = data.date.getFullYear().toString().slice(2);
                const month = monthNames[data.date.getMonth()];
                return { 
                    name: `${month} '${year}`, 
                    income: data.income,
                    expense: data.expense
                };
            });
    }, [transactions]);

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Expense by Category Report</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={expenseByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                    {expenseByCategory.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: '#4b5563', borderRadius: '0.5rem' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div>
                        <ul className="space-y-2">
                            {expenseByCategory.map((item, index) => (
                                <li key={item.name} className="flex items-center justify-between p-2 rounded-md bg-gray-100 dark:bg-gray-700">
                                    <div className="flex items-center">
                                        <span className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                        <span className="font-medium">{item.name}</span>
                                    </div>
                                    <span className="font-semibold">{formatCurrency(item.value, currency)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Income vs. Expense History (Last 12 Months)</CardTitle>
                </CardHeader>
                <CardContent className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={incomeVsExpenseData}>
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(31, 41, 55, 0.8)',
                                    borderColor: '#4b5563',
                                    borderRadius: '0.5rem'
                                }}
                            />
                            <Legend />
                            <Bar dataKey="income" fill="#22c55e" name="Income" />
                            <Bar dataKey="expense" fill="#ef4444" name="Expense" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
};