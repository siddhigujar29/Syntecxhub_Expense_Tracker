export const CATEGORIES = {
  expense: [
    { id: 'food', name: 'Food & Dining', icon: 'Utensils', color: 'from-amber-500 to-orange-500', badgeBg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20' },
    { id: 'housing', name: 'Rent & Housing', icon: 'Home', color: 'from-blue-500 to-indigo-500', badgeBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' },
    { id: 'transport', name: 'Transportation', icon: 'Car', color: 'from-cyan-500 to-teal-500', badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20' },
    { id: 'shopping', name: 'Shopping & Groceries', icon: 'ShoppingBag', color: 'from-pink-500 to-rose-500', badgeBg: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/20' },
    { id: 'entertainment', name: 'Entertainment & Fun', icon: 'Film', color: 'from-purple-500 to-violet-500', badgeBg: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20' },
    { id: 'health', name: 'Health & Fitness', icon: 'Activity', color: 'from-emerald-500 to-green-500', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' },
    { id: 'utilities', name: 'Bills & Utilities', icon: 'Zap', color: 'from-yellow-500 to-amber-500', badgeBg: 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-500/20' },
    { id: 'other_expense', name: 'Other Expenses', icon: 'Tag', color: 'from-slate-500 to-zinc-500', badgeBg: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20' }
  ],
  income: [
    { id: 'salary', name: 'Salary & Wages', icon: 'Briefcase', color: 'from-emerald-500 to-teal-500', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' },
    { id: 'freelance', name: 'Freelance & Contract', icon: 'Laptop', color: 'from-indigo-500 to-purple-500', badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20' },
    { id: 'investment', name: 'Investments & Dividends', icon: 'TrendingUp', color: 'from-cyan-500 to-blue-500', badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20' },
    { id: 'gift', name: 'Gifts & Rewards', icon: 'Gift', color: 'from-rose-500 to-pink-500', badgeBg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20' },
    { id: 'other_income', name: 'Other Income', icon: 'Wallet', color: 'from-lime-500 to-emerald-500', badgeBg: 'bg-lime-50 text-lime-700 border-lime-200 dark:bg-lime-500/10 dark:text-lime-400 dark:border-lime-500/20' }
  ]
};

export const PAYMENT_METHODS = [
  'Credit/Debit Card',
  'UPI / Digital Wallet',
  'Cash',
  'Net Banking',
  'Other'
];

export const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'JPY', symbol: '¥', label: 'JPY (¥)' }
];

export const INITIAL_MOCK_DATA = [
  {
    id: 'exp-101',
    title: 'Monthly Tech Salary',
    amount: 4500,
    type: 'income',
    category: 'salary',
    date: '2026-11-01',
    paymentMethod: 'Net Banking',
    notes: 'Base salary for November credited'
  },
  {
    id: 'exp-102',
    title: 'Apartment Rent',
    amount: 1200,
    type: 'expense',
    category: 'housing',
    date: '2026-11-02',
    paymentMethod: 'Net Banking',
    notes: 'Rent + maintenance fee'
  },
  {
    id: 'exp-103',
    title: 'Whole Foods Grocery',
    amount: 145.5,
    type: 'expense',
    category: 'shopping',
    date: '2026-11-05',
    paymentMethod: 'Credit/Debit Card',
    notes: 'Organic fruits, vegetables, oats & snacks'
  },
  {
    id: 'exp-104',
    title: 'Client UI Design Project',
    amount: 850,
    type: 'income',
    category: 'freelance',
    date: '2026-11-10',
    paymentMethod: 'UPI / Digital Wallet',
    notes: 'Mobile app UI design milestone 1'
  },
  {
    id: 'exp-105',
    title: 'Dinner at Bistro Moderne',
    amount: 82.25,
    type: 'expense',
    category: 'food',
    date: '2026-11-12',
    paymentMethod: 'Credit/Debit Card',
    notes: 'Weekend dinner with friends'
  }
];
