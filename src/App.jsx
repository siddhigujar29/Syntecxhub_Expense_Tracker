import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Wallet,
  Plus,
  BarChart2,
  PieChart,
  LayoutDashboard,
  ListOrdered
} from 'lucide-react';

import { mockExpenseApi } from './services/mockApi';
import { exportToCSV, formatCurrency } from './utils/formatters';

import { Navbar } from './components/Navbar';
import { MetricCards } from './components/MetricCards';
import { BudgetWidget } from './components/BudgetWidget';
import { CategoryBreakdown } from './components/CategoryBreakdown';
import { TransactionFilters } from './components/TransactionFilters';
import { TransactionList } from './components/TransactionList';
import { ExpenseFormModal } from './components/ExpenseFormModal';
import { AnalyticsView } from './components/AnalyticsView';
import { MobileNav } from './components/MobileNav';
import { Toast } from './components/Toast';

export function App() {
  // -------------------------------------------------------------
  // 1. STATE MANAGEMENT (useState)
  // -------------------------------------------------------------
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'expense' | 'income'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  // Budget
  const [monthlyBudget, setMonthlyBudget] = useState(() => mockExpenseApi.getSavedBudget());

  // Tabs for Mobile & Desktop
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);

  // -------------------------------------------------------------
  // 2. REFS FOR FOCUS MANAGEMENT (useRef)
  // -------------------------------------------------------------
  const mainContentRef = useRef(null);

  // -------------------------------------------------------------
  // 3. EFFECT HOOKS (useEffect)
  // -------------------------------------------------------------
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark', 'bg-slate-950', 'text-slate-100');
    document.body.classList.add('bg-slate-50', 'text-slate-800');
  }, []);

  // Fetch initial data from Mock API on mount
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    mockExpenseApi.fetchExpenses()
      .then((data) => {
        if (isMounted) {
          setExpenses(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setIsLoading(false);
          showToast(err.message || 'Error fetching records', 'error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Keyboard shortcut listener: 'N' or 'n' opens modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        (e.key === 'n' || e.key === 'N') &&
        !isModalOpen &&
        e.target.tagName !== 'INPUT' &&
        e.target.tagName !== 'TEXTAREA' &&
        e.target.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        setEditingTransaction(null);
        setIsModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const triggerConfetti = useCallback(() => {
    try {
      confetti({
        particleCount: 50,
        spread: 45,
        origin: { y: 0.7 }
      });
    } catch (e) {
      // safe fallback
    }
  }, []);

  // -------------------------------------------------------------
  // 4. PERFORMANCE OPTIMIZATION (useMemo)
  // -------------------------------------------------------------
  const totalIncome = useMemo(() => {
    return expenses
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [expenses]);

  const totalExpense = useMemo(() => {
    return expenses
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [expenses]);

  const netBalance = useMemo(() => {
    return totalIncome - totalExpense;
  }, [totalIncome, totalExpense]);

  const savingsRate = useMemo(() => {
    if (totalIncome <= 0) return 0;
    const rate = ((totalIncome - totalExpense) / totalIncome) * 100;
    return Math.max(0, Math.round(rate));
  }, [totalIncome, totalExpense]);

  const incomeCount = useMemo(() => {
    return expenses.filter((e) => e.type === 'income').length;
  }, [expenses]);

  const expenseCount = useMemo(() => {
    return expenses.filter((e) => e.type === 'expense').length;
  }, [expenses]);

  const categoryStats = useMemo(() => {
    const expenseItems = expenses.filter((e) => e.type === 'expense');
    const categoryTotals = {};
    const categoryCounts = {};

    expenseItems.forEach((item) => {
      const cat = item.category || 'other_expense';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + (Number(item.amount) || 0);
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    const stats = Object.keys(categoryTotals).map((categoryId) => {
      const total = categoryTotals[categoryId];
      const percentage = totalExpense > 0 ? Math.round((total / totalExpense) * 100) : 0;
      return {
        categoryId,
        total,
        count: categoryCounts[categoryId],
        percentage
      };
    });

    return stats.sort((a, b) => b.total - a.total);
  }, [expenses, totalExpense]);

  const hasActiveFilters = useMemo(() => {
    return (
      searchTerm.trim() !== '' ||
      filterType !== 'all' ||
      selectedCategory !== 'all' ||
      sortBy !== 'date-desc'
    );
  }, [searchTerm, filterType, selectedCategory, sortBy]);

  const filteredTransactions = useMemo(() => {
    return expenses
      .filter((item) => {
        if (filterType !== 'all' && item.type !== filterType) {
          return false;
        }
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }
        if (searchTerm.trim() !== '') {
          const query = searchTerm.toLowerCase();
          const matchesTitle = item.title?.toLowerCase().includes(query);
          const matchesNotes = item.notes?.toLowerCase().includes(query);
          const matchesCategory = item.category?.toLowerCase().includes(query);
          const matchesAmount = item.amount?.toString().includes(query);
          if (!matchesTitle && !matchesNotes && !matchesCategory && !matchesAmount) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sortBy === 'amount-desc') return b.amount - a.amount;
        if (sortBy === 'amount-asc') return a.amount - b.amount;
        return 0;
      });
  }, [expenses, filterType, selectedCategory, searchTerm, sortBy]);

  // -------------------------------------------------------------
  // 5. CALLBACK HANDLERS (useCallback)
  // -------------------------------------------------------------
  const handleSaveTransaction = useCallback(async (transactionData) => {
    if (transactionData.id) {
      const updated = await mockExpenseApi.updateExpense(transactionData.id, transactionData);
      setExpenses((prev) =>
        prev.map((item) => (item.id === transactionData.id ? updated : item))
      );
      showToast(`Updated "${transactionData.title}"`, 'success');
    } else {
      const created = await mockExpenseApi.addExpense(transactionData);
      setExpenses((prev) => [created, ...prev]);
      showToast(`Added "${transactionData.title}"`, 'success');
      if (transactionData.type === 'income') {
        triggerConfetti();
      }
    }
    setEditingTransaction(null);
  }, [showToast, triggerConfetti]);

  const handleDeleteTransaction = useCallback(async (id) => {
    const itemToDelete = expenses.find((e) => e.id === id);
    await mockExpenseApi.deleteExpense(id);
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    showToast(`Deleted ${itemToDelete?.title || 'record'}`, 'info');
  }, [expenses, showToast]);

  const handleEdit = useCallback((transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setFilterType('all');
    setSelectedCategory('all');
    setSortBy('date-desc');
  }, []);

  const handleUpdateBudget = useCallback((newBudget) => {
    setMonthlyBudget(newBudget);
    mockExpenseApi.saveBudget(newBudget);
    showToast(`Monthly budget set to ₹${newBudget}`, 'success');
  }, [showToast]);

  const handleClearAllData = useCallback(async () => {
    await mockExpenseApi.clearAllData();
    setExpenses([]);
    showToast('All transaction records cleared', 'info');
  }, [showToast]);

  const handleExportCSV = useCallback(() => {
    exportToCSV(filteredTransactions);
    showToast('Downloaded transactions CSV', 'success');
  }, [filteredTransactions, showToast]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col antialiased selection:bg-indigo-500 selection:text-white pb-16 sm:pb-8 w-full">

      {/* Top Header - Named "Expense Tracker" with ₹ currency */}
      <Navbar
        onOpenAddModal={() => {
          setEditingTransaction(null);
          setIsModalOpen(true);
        }}
        onClearAllData={handleClearAllData}
        onExportCSV={handleExportCSV}
        totalTransactions={expenses.length}
      />

      {/* Main Full-Width Container with comfortable normal padding */}
      <main ref={mainContentRef} className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 space-y-4 sm:space-y-5">

        {/* MOBILE VIEW HERO CARD */}
        <div className="sm:hidden rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-700 text-white p-4.5 shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-100 flex items-center space-x-1">
              <Wallet className="h-3 w-3" />
              <span>Net Available Balance</span>
            </span>

          </div>

          <div className="mb-2.5">
            <h2 className="text-2xl font-black tracking-tight">
              {formatCurrency(netBalance)}
            </h2>
            <div className="flex items-center space-x-2 text-[11px] text-indigo-100 mt-0.5">
              <span>+{formatCurrency(totalIncome)}</span>
              <span>•</span>
              <span>-{formatCurrency(totalExpense)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-white/15">
            <button
              onClick={() => {
                setEditingTransaction(null);
                setIsModalOpen(true);
              }}
              className="flex items-center justify-center space-x-1 py-1 px-2.5 rounded-lg bg-white text-indigo-900 text-xs font-bold active:scale-95 transition"
            >
              <Plus className="h-3.5 w-3.5 text-indigo-600" />
              <span>Add Record</span>
            </button>
            <button
              onClick={() => setActiveTab('breakdown')}
              className="flex items-center justify-center space-x-1 py-1 px-2.5 rounded-lg bg-white/15 text-white text-xs font-semibold active:scale-95 transition"
            >
              <PieChart className="h-3.5 w-3.5" />
              <span>Breakdown</span>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <div className="hidden sm:flex items-center justify-between border-b border-slate-200/90 pb-2">
          <div className="flex items-center space-x-1 bg-white p-0.5 rounded-lg border border-slate-200 shadow-2xs">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${activeTab === 'transactions'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <ListOrdered className="h-3.5 w-3.5" />
              <span>All Records ({expenses.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('breakdown')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${activeTab === 'breakdown'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <PieChart className="h-3.5 w-3.5" />
              <span>Category Breakdown</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${activeTab === 'analytics'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <BarChart2 className="h-3.5 w-3.5" />
              <span>Analytics</span>
            </button>
          </div>

          <div className="text-[10.5px] text-slate-500 flex items-center space-x-2">
            <span>Press <kbd className="px-1 py-0.2 bg-slate-200 rounded font-mono text-[9px] text-slate-700">N</kbd> to add</span>
            <span>•</span>
            <span><kbd className="px-1 py-0.2 bg-slate-200 rounded font-mono text-[9px] text-slate-700">/</kbd> to search</span>
          </div>
        </div>

        {/* 4 Professional Metric Cards with decreased padding */}
        <MetricCards
          balance={netBalance}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          savingsRate={savingsRate}
          incomeCount={incomeCount}
          expenseCount={expenseCount}
        />

        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">

            {/* Left 8 Cols: Filters & Transactions */}
            <div className="lg:col-span-8 space-y-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">Recent Transactions</h3>
                  <p className="text-xs text-slate-500">Search, filter, or manage ledger records</p>
                </div>

                <button
                  onClick={() => {
                    setEditingTransaction(null);
                    setIsModalOpen(true);
                  }}
                  className="sm:hidden flex items-center space-x-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </div>

              {/* Filters */}
              <TransactionFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                filterType={filterType}
                onFilterTypeChange={setFilterType}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                onClearFilters={handleClearFilters}
                hasActiveFilters={hasActiveFilters}
              />

              {/* Transactions List */}
              <TransactionList
                transactions={filteredTransactions}
                isLoading={isLoading}
                onEdit={handleEdit}
                onDelete={handleDeleteTransaction}
                onOpenAddModal={() => {
                  setEditingTransaction(null);
                  setIsModalOpen(true);
                }}
              />
            </div>

            {/* Right 4 Cols: Budget & Breakdown Sidebar */}
            <div className="lg:col-span-4 space-y-4">
              <BudgetWidget
                monthlyBudget={monthlyBudget}
                onUpdateBudget={handleUpdateBudget}
                totalExpense={totalExpense}
                onTriggerConfetti={triggerConfetti}
              />

              <CategoryBreakdown
                categoryStats={categoryStats}
                totalExpense={totalExpense}
              />
            </div>
          </div>
        )}

        {/* TAB 2: ALL TRANSACTIONS */}
        {activeTab === 'transactions' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">Transaction History</h3>
                <p className="text-[10px] text-slate-500">Complete ledger of recorded income and expenses</p>
              </div>
              {expenses.length > 0 && (
                <button
                  onClick={handleExportCSV}
                  className="flex items-center space-x-1 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs cursor-pointer"
                >
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            <TransactionFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              filterType={filterType}
              onFilterTypeChange={setFilterType}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              onClearFilters={handleClearFilters}
              hasActiveFilters={hasActiveFilters}
            />

            <TransactionList
              transactions={filteredTransactions}
              isLoading={isLoading}
              onEdit={handleEdit}
              onDelete={handleDeleteTransaction}
              onOpenAddModal={() => {
                setEditingTransaction(null);
                setIsModalOpen(true);
              }}
            />
          </div>
        )}

        {/* TAB 3: CATEGORY BREAKDOWN */}
        {activeTab === 'breakdown' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <CategoryBreakdown
              categoryStats={categoryStats}
              totalExpense={totalExpense}
            />
            <BudgetWidget
              monthlyBudget={monthlyBudget}
              onUpdateBudget={handleUpdateBudget}
              totalExpense={totalExpense}
              onTriggerConfetti={triggerConfetti}
            />
          </div>
        )}

        {/* TAB 4: ANALYTICS */}
        {activeTab === 'analytics' && (
          <AnalyticsView
            expenses={expenses}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={netBalance}
            categoryStats={categoryStats}
          />
        )}

      </main>

      {/* Modal / Drawer for Adding / Editing */}
      <ExpenseFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleSaveTransaction}
        initialData={editingTransaction}
      />

      {/* Mobile Bottom Dock */}
      <MobileNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenAddModal={() => {
          setEditingTransaction(null);
          setIsModalOpen(true);
        }}
      />

      {/* Toast Alert */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default App;
