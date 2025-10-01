
import React, { useState, useEffect, useCallback } from 'react';
import useLocalStorage from './hooks/useLocalStorage.ts';
import { Header } from './components/layout/Header.tsx';
import { Sidebar } from './components/layout/Sidebar.tsx';
import { DashboardView } from './components/views/DashboardView.tsx';
import { TransactionsView } from './components/views/TransactionsView.tsx';
import { BudgetsView } from './components/views/BudgetsView.tsx';
import { GoalsView } from './components/views/GoalsView.tsx';
import { ReportsView } from './components/views/ReportsView.tsx';
import { ProfileView } from './components/views/ProfileView.tsx';
import * as api from './services/api.ts';
import type { User, Transaction, Budget, Goal } from './types.ts';
import { View } from './types.ts';
import { AuthView } from './components/views/AuthView.tsx';

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-600"></div>
    </div>
);

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [currentView, setCurrentView] = useLocalStorage<View>('fintech-view', View.Dashboard);
  const [isSidebarOpen, setSidebarOpen] = useLocalStorage<boolean>('fintech-sidebar', true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [accountExists, setAccountExists] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const [authStatus, accExists] = await Promise.all([
            api.getAuthenticatedUser(),
            api.checkAccountExists()
        ]);
        setAccountExists(accExists);
        if (authStatus) {
            setUser(authStatus);
            setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Auth check failed", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  const fetchData = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
        setIsLoading(true);
        const [fetchedTransactions, fetchedBudgets, fetchedGoals] = await Promise.all([
            api.getTransactions(),
            api.getBudgets(),
            api.getGoals(),
        ]);
        setTransactions(fetchedTransactions);
        setBudgets(fetchedBudgets);
        setGoals(fetchedGoals);
    } catch(error) {
        console.error("Failed to fetch data", error);
    } finally {
        setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = await api.addTransaction(transaction);
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = async (updatedTransaction: Transaction) => {
    const returnedTransaction = await api.updateTransaction(updatedTransaction);
    setTransactions(prev => prev.map(t => t.id === returnedTransaction.id ? returnedTransaction : t));
  };

  const deleteTransaction = async (id: string) => {
    await api.deleteTransaction(id);
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addBudget = async (budget: Omit<Budget, 'id' | 'spent'>) => {
    const newBudget = await api.addBudget(budget);
    setBudgets(prev => [...prev, newBudget]);
  };

  const addGoal = async (goal: Omit<Goal, 'id' | 'currentAmount'>) => {
    const newGoal = await api.addGoal(goal);
    setGoals(prev => [...prev, newGoal]);
  };

  const handleUpdateUser = async (updatedUser: User) => {
    const user = await api.updateUser(updatedUser);
    setUser(user);
  };

  const handleLogin = async (email: string, password?: string) => {
    try {
        setIsLoading(true);
        const loggedInUser = await api.login(email, password);
        setUser(loggedInUser);
        setIsAuthenticated(true);
    } catch (error) {
      alert(error instanceof Error ? error.message : "An unknown error occurred.");
      setIsLoading(false);
    }
  };
  
  const handleSignup = async (signupData: Pick<User, 'name' | 'email' | 'password'>) => {
    try {
      setIsLoading(true);
      const newUser = await api.signup(signupData);
      setUser(newUser);
      setIsAuthenticated(true);
      setAccountExists(true);
    } catch (error) {
      alert(error instanceof Error ? error.message : "An unknown error occurred.");
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    setIsAuthenticated(false);
    setUser(null);
  };

  const renderView = () => {
    if (!user) return null;
    switch (currentView) {
      case View.Dashboard:
        return <DashboardView transactions={transactions} budgets={budgets} goals={goals} user={user} />;
      case View.Transactions:
        return <TransactionsView transactions={transactions} addTransaction={addTransaction} updateTransaction={updateTransaction} deleteTransaction={deleteTransaction} currency={user.currency} />;
      case View.Budgets:
        return <BudgetsView budgets={budgets} addBudget={addBudget} transactions={transactions} currency={user.currency} />;
      case View.Goals:
        return <GoalsView goals={goals} addGoal={addGoal} currency={user.currency} />;
      case View.Reports:
        return <ReportsView transactions={transactions} currency={user.currency} />;
      case View.Profile:
        return <ProfileView user={user} setUser={handleUpdateUser} />;
      default:
        return <DashboardView transactions={transactions} budgets={budgets} goals={goals} user={user} />;
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <AuthView accountExists={accountExists} onLogin={handleLogin} onSignup={handleSignup} />;
  if (!user) return <LoadingSpinner />;

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <Header user={user} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} isSidebarOpen={isSidebarOpen} onLogout={handleLogout} />
        <main className="p-4 sm:p-6 lg:p-8 overflow-y-auto">{renderView()}</main>
      </div>
    </div>
  );
}

export default App;