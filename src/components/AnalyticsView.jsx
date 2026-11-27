import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Award,
  ShieldCheck,
  BarChart3
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const AnalyticsView = ({
  expenses,
  totalIncome,
  totalExpense,
  balance,
  currency,
  categoryStats
}) => {
  const expenseItems = expenses.filter((e) => e.type === 'expense');
  const incomeItems = expenses.filter((e) => e.type === 'income');

  const totalFlow = totalIncome + totalExpense;
  const incomePct = totalFlow > 0 ? Math.round((totalIncome / totalFlow) * 100) : 50;
  const expensePct = totalFlow > 0 ? Math.round((totalExpense / totalFlow) * 100) : 50;

  if (!expenses || expenses.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 text-center shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-3 text-indigo-600">
          <BarChart3 className="h-6 w-6 stroke-[1.75]" />
        </div>
        <h4 className="text-base font-bold text-slate-900 mb-1">No Analytics Available</h4>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Start recording transactions to view your cash flow ratio, average transaction sizes, and insights.
        </p>
      </div>
    );
  }

  const highestExpense = expenseItems.length > 0
    ? [...expenseItems].sort((a, b) => b.amount - a.amount)[0]
    : null;

  const highestIncome = incomeItems.length > 0
    ? [...incomeItems].sort((a, b) => b.amount - a.amount)[0]
    : null;

  const avgExpense = expenseItems.length > 0
    ? totalExpense / expenseItems.length
    : 0;

  return (
    <div className="space-y-4">
      {/* Flow Ratio */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-4.5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <BarChart3 className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 leading-tight">Cash Flow Ratio</h4>
              <p className="text-[11px] text-slate-500">Inflow vs Outflow</p>
            </div>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            Total Flow: {formatCurrency(totalFlow, currency)}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex p-0.5">
            <div
              className="h-full bg-emerald-500 rounded-l-full transition-all duration-500"
              style={{ width: `${incomePct}%` }}
              title={`Income: ${incomePct}%`}
            ></div>
            <div
              className="h-full bg-rose-500 rounded-r-full transition-all duration-500"
              style={{ width: `${expensePct}%` }}
              title={`Expense: ${expensePct}%`}
            ></div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center text-emerald-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>
              Income: {incomePct}% ({formatCurrency(totalIncome, currency)})
            </span>
            <span className="flex items-center text-rose-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-rose-500 mr-1.5"></span>
              Expense: {expensePct}% ({formatCurrency(totalExpense, currency)})
            </span>
          </div>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500">Peak Single Expense</span>
            <div className="p-1 rounded-lg bg-rose-50 text-rose-600">
              <TrendingDown className="h-3.5 w-3.5" />
            </div>
          </div>
          <p className="text-lg font-extrabold text-slate-900 mb-0.5">
            {highestExpense ? formatCurrency(highestExpense.amount, currency) : 'N/A'}
          </p>
          <p className="text-[11px] text-slate-500 truncate">
            {highestExpense ? highestExpense.title : 'No expenses logged'}
          </p>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500">Peak Single Inflow</span>
            <div className="p-1 rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <p className="text-lg font-extrabold text-slate-900 mb-0.5">
            {highestIncome ? formatCurrency(highestIncome.amount, currency) : 'N/A'}
          </p>
          <p className="text-[11px] text-slate-500 truncate">
            {highestIncome ? highestIncome.title : 'No income logged'}
          </p>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-500">Average Expense</span>
            <div className="p-1 rounded-lg bg-indigo-50 text-indigo-600">
              <Award className="h-3.5 w-3.5" />
            </div>
          </div>
          <p className="text-lg font-extrabold text-slate-900 mb-0.5">
            {formatCurrency(avgExpense, currency)}
          </p>
          <p className="text-[11px] text-slate-500">
            Across {expenseItems.length} records
          </p>
        </div>
      </div>

      {/* Financial Health Advice Card */}
      <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200/80 p-4 shadow-2xs">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700 flex-shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-0.5">Financial Wellness Insight</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {balance > 0
                ? `You maintain a positive cash surplus of ${formatCurrency(balance, currency)}. Consider allocating 20% of net savings into an emergency buffer.`
                : balance < 0
                ? `Your total expenses exceed incoming cash by ${formatCurrency(Math.abs(balance), currency)}. Review high-outflow categories.`
                : `Your balance is currently 0. Start adding expenses or income to view tips.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
