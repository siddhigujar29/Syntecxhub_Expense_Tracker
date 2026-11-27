import { INITIAL_MOCK_DATA } from '../constants/categories';

const STORAGE_KEY = 'spendwise_expenses_v4';
const BUDGET_KEY = 'spendwise_budget_v3';
const CURRENCY_KEY = 'spendwise_currency_v3';
const THEME_KEY = 'spendwise_theme_v3';

/**
 * Mock API service simulating asynchronous REST endpoints with latency & localStorage persistence
 */
export const mockExpenseApi = {
  // Simulate GET /api/expenses - Starts with empty array by default (no dummy data)
  async fetchExpenses() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored !== null) {
            resolve(JSON.parse(stored));
          } else {
            // Default: start with completely clean slate (no transactions)
            localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
            resolve([]);
          }
        } catch (err) {
          reject(new Error('Failed to load expense data from mock server.'));
        }
      }, 350);
    });
  },

  // Simulate POST /api/expenses
  async addExpense(expense) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newExpense = {
          ...expense,
          id: `exp-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          amount: parseFloat(expense.amount) || 0
        };
        const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const updated = [newExpense, ...current];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        resolve(newExpense);
      }, 250);
    });
  },

  // Simulate PUT /api/expenses/:id
  async updateExpense(id, updatedFields) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const updated = current.map((item) =>
          item.id === id ? { ...item, ...updatedFields, amount: parseFloat(updatedFields.amount) || 0 } : item
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        resolve(updated.find((i) => i.id === id));
      }, 250);
    });
  },

  // Simulate DELETE /api/expenses/:id
  async deleteExpense(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const updated = current.filter((item) => item.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        resolve(id);
      }, 250);
    });
  },

  // Clear all data (starts fresh with 0 data)
  async clearAllData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
        resolve([]);
      }, 250);
    });
  },

  // Load sample demo data on user demand
  async loadDemoData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_DATA));
        resolve(INITIAL_MOCK_DATA);
      }, 350);
    });
  },

  // Local storage helpers for budget, currency & theme
  getSavedBudget() {
    const val = localStorage.getItem(BUDGET_KEY);
    return val ? parseFloat(val) : 2000;
  },

  saveBudget(amount) {
    localStorage.setItem(BUDGET_KEY, amount.toString());
  },

  getSavedCurrency() {
    return 'INR';
  },

  saveCurrency() {
    // locked to INR
  },

  getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || 'light'; // Default to light mode!
  },

  saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }
};
