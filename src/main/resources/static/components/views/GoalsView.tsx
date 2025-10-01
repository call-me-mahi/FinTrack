

import React, { useState } from 'react';
import type { Goal, User } from '../../types.ts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.tsx';
import { Button } from '../ui/Button.tsx';
import { Modal } from '../ui/Modal.tsx';
import { ProgressBar } from '../ui/ProgressBar.tsx';

interface GoalsViewProps {
    goals: Goal[];
    addGoal: (goal: Omit<Goal, 'id' | 'currentAmount'>) => Promise<void>;
    currency: User['currency'];
}

const GoalForm: React.FC<{
    onSubmit: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
    onClose: () => void;
}> = ({ onSubmit, onClose }) => {
    const [name, setName] = useState('');
    const [targetAmount, setTargetAmount] = useState('');
    const [targetDate, setTargetDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            name,
            targetAmount: parseFloat(targetAmount),
            targetDate
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Goal Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Target Amount</label>
                <input type="number" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Target Date</label>
                <input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit">Add Goal</Button>
            </div>
        </form>
    );
};

const formatCurrency = (amount: number, currency: User['currency']) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};

export const GoalsView: React.FC<GoalsViewProps> = ({ goals, addGoal, currency }) => {
    const [isModalOpen, setModalOpen] = useState(false);

    const handleAddGoal = async (goal: Omit<Goal, 'id' | 'currentAmount'>) => {
        await addGoal(goal);
        setModalOpen(false);
    };

    return (
        <div>
            <Card>
                <CardHeader className="flex justify-between items-center">
                    <CardTitle>Savings Goals</CardTitle>
                    <Button onClick={() => setModalOpen(true)}>Create Goal</Button>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {goals.map(goal => (
                            <div key={goal.id} className="p-4 border rounded-lg dark:border-gray-700 space-y-3">
                                <h4 className="font-semibold text-lg">{goal.name}</h4>
                                <ProgressBar value={goal.currentAmount} max={goal.targetAmount} colorClass="bg-blue-500" />
                                <div className="text-sm">
                                    <p><span className="font-medium">{formatCurrency(goal.currentAmount, currency)}</span> saved</p>
                                    <p className="text-gray-500 dark:text-gray-400">Target: {formatCurrency(goal.targetAmount, currency)}</p>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Target Date: {new Date(goal.targetDate).toLocaleDateString()}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Create New Savings Goal">
                <GoalForm onSubmit={handleAddGoal} onClose={() => setModalOpen(false)} />
            </Modal>
        </div>
    );
};