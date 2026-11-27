# 💰 SpendWise - Modern Responsive Expense Tracker & Financial Manager

A responsive, high-performance Expense Tracker and Budget Management web application built with **React 19**, **Tailwind CSS v4**, and **Lucide Icons**. Designed with modern fintech aesthetics, mobile-first responsive architecture, and deep implementation of core React hooks.

---

## 🚀 Key Features & React Hooks Implementation

### 1. `useState` (Form Inputs & App State Management)
- **Form Input State**: Controlled inputs for `title`, `amount`, `type` (expense vs income), `category`, `date`, `paymentMethod`, and `notes` in `ExpenseFormModal.jsx`.
- **Filtering & Search State**: Live search query, transaction type filter (`all`, `expense`, `income`), category selector, and sort order (`date-desc`, `date-asc`, `amount-desc`, `amount-asc`).
- **Interactive Controls**: State management for modal visibility, active mobile navigation tabs (`dashboard`, `transactions`, `breakdown`, `analytics`), monthly budget target, selected currency, and toast notifications.

### 2. `useEffect` (Mock API Integration & Lifecycle Effects)
- **Simulated REST API**: Fetches initial seed data via an asynchronous mock service (`mockExpenseApi.fetchExpenses()`) with realistic latency and error handling.
- **LocalStorage Persistence**: Synchronizes expenses, monthly budgets, and currency settings to `localStorage`.
- **Keyboard Shortcuts**: Global key listeners (`N` for Quick Add Transaction, `/` to focus search bar, `Esc` to close modal).
- **Auto-dismissing Toasts**: Timed notification banners for actions (add, edit, delete, export).

### 3. `useRef` (Form Field Focus Management)
- **Auto-focus on Modal Mount**: Focuses the title/description input field immediately when the modal or mobile bottom drawer opens.
- **Form Reset & Refocus**: Restores focus to the first input field when the "Reset & Focus" button is triggered.
- **Validation Error Redirection**: Programmatically moves cursor focus to invalid fields (title or amount) if form validation fails.
- **Search Bar Quick Jump**: Focuses search input upon pressing the `/` shortcut.

### 4. `useMemo` (Performance Optimization & Metric Calculations)
- **Total Balance**: Computes net surplus/deficit (`totalIncome - totalExpense`).
- **Savings Rate Percentage**: Calculates ratio of savings relative to inflow.
- **Category Spend Distribution**: Aggregates totals, transaction counts, and percentage share per category.
- **Filtered & Sorted Ledger**: Eliminates unnecessary re-sorting and re-filtering during unrelated re-renders.
- **Budget Thresholds**: Dynamic computation of budget consumed and remaining allowance.

### 5. `useCallback` (Memoized Event Handlers)
- Memoized action dispatchers for adding, editing, and deleting records (`handleSaveTransaction`, `handleDeleteTransaction`, `handleEdit`).
- Optimized callback for resetting filters and clearing active form inputs.
- Export to CSV generator and mock data re-seeding handlers.

---

## 📱 Mobile-First & Responsive Design

- **Mobile Bottom Navigation Dock**: Fixed thumb-friendly navigation bar on mobile screens for switching between Overview, Records, Breakdown, and Analytics.
- **Floating Action Button (FAB)**: Elevated gradient `+` button in the mobile dock for instant one-handed expense logging.
- **Responsive Drawer / Modal**: Smooth bottom-sheet on mobile devices, transitioning to centered dialogs on desktop screens.
- **Touch Targets**: Minimum 44px thumb targets for accessibility and smooth mobile interaction.
- **Currency Switcher**: Real-time support for **USD ($)**, **INR (₹)**, **EUR (€)**, **GBP (£)**, and **JPY (¥)**.
- **CSV Data Export**: Instant download of reports formatted for Excel and Google Sheets.
- **Confetti Celebrations**: Visual reward for positive savings and within-budget milestones.

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```
Preview production build:
```bash
npm run preview
```
