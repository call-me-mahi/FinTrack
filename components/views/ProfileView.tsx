
import React, { useState, useRef } from 'react';
import type { User } from '../../types.ts';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.tsx';
import { Button } from '../ui/Button.tsx';

interface ProfileViewProps {
    user: User;
    setUser: (user: User) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, setUser }) => {
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [currency, setCurrency] = useState(user.currency);
    const [isEditing, setIsEditing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSave = () => {
        const updatedUser = { ...user, name, email, currency };
        setUser(updatedUser);
        setIsEditing(false);
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    const updatedUser = { ...user, avatarUrl: reader.result as string };
                    setUser(updatedUser);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };


    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader className="flex justify-between items-center">
                    <CardTitle>My Profile</CardTitle>
                    <Button onClick={() => setIsEditing(!isEditing)} variant="ghost">
                        {isEditing ? 'Cancel' : 'Edit Profile'}
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div className="flex flex-col items-center space-y-4">
                            <div className="relative">
                                <img className="h-24 w-24 rounded-full object-cover" src={user.avatarUrl} alt={user.name} />
                                {isEditing && (
                                    <button
                                        onClick={triggerFileSelect}
                                        className="absolute bottom-0 right-0 bg-indigo-600 p-1.5 rounded-full text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        aria-label="Change profile picture"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a4 4 0 100-8 4 4 0 000 8z" clipRule="evenodd" />
                                            <path fillRule="evenodd" d="M10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                className="hidden"
                                accept="image/png, image/jpeg, image/gif"
                            />
                            {!isEditing && <h3 className="text-2xl font-bold">{user.name}</h3>}
                        </div>
                        <div className="grid grid-cols-1 gap-y-6">
                             <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</label>
                                {isEditing ? (
                                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" />
                                ) : (
                                    <p className="mt-1 text-lg font-semibold">{name}</p>
                                )}
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">Email Address</label>
                                {isEditing ? (
                                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" />
                                ) : (
                                    <p className="mt-1 text-lg">{email}</p>
                                )}
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">Preferred Currency</label>
                                 {isEditing ? (
                                    <select value={currency} onChange={e => setCurrency(e.target.value as User['currency'])} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600">
                                        <option value="INR">INR - Indian Rupee</option>
                                        <option value="USD">USD - US Dollar</option>
                                        <option value="EUR">EUR - Euro</option>
                                        <option value="GBP">GBP - British Pound</option>
                                        <option value="JPY">JPY - Japanese Yen</option>
                                    </select>
                                ) : (
                                    <p className="mt-1 text-lg">{currency}</p>
                                )}
                            </div>
                        </div>
                        {isEditing && (
                            <div className="flex justify-end">
                                <Button onClick={handleSave}>Save Changes</Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};