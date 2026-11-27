import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const MetricCards = ({
  balance,
  totalIncome,
  totalExpense,
  savingsRate,
  incomeCount,
  expenseCount
}) => {
  const isPositive = balance >= 0;
  const hasTransactions = incomeCount > 0 || expenseCount > 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
      
      {/* 1. Total Net Balance Card */}
      <div className="relative rounded-xl bg-white border border-slate-200/90 border-t-3 border-t-indigo-600 p-2.5 sm:p-3.5 shadow-2xs hover:shadow-xs transition duration-150 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate mr-1">
            Net Balance
          </span>
          <div className="p-1 sm:p-1.5 rounded-lg bg-indigo-50 text-indigo-600 flex-shrink-0">
            <Wallet className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
        </div>

        <div className="space-y-0.5 sm:space-y-1">
          <h3 className={`text-base sm:text-xl lg:text-2xl font-black tracking-tight leading-tight truncate ${
            !hasTransactions ? 'text-slate-900' : isPositive ? 'text-slate-900' : 'text-rose-600'
          }`}>
            {formatCurrency(balance)}
          </h3>

          <div className="flex items-center space-x-1 sm:space-x-1.5 text-[10px] sm:text-xs pt-0.5 flex-wrap">
            <span className={`inline-flex items-center px-1 sm:px-1.5 py-0.2 rounded font-bold text-[9px] sm:text-[10px] ${
              !hasTransactions
                ? 'bg-slate-100 text-slate-600'
                : isPositive
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                : 'bg-rose-50 text-rose-700 border border-rose-200/60'
            }`}>
              {hasTransactions ? (
                isPositive ? <ArrowUpRight className="h-2.5 w-2.5 mr-0.5" /> : <ArrowDownRight className="h-2.5 w-2.5 mr-0.5" />
              ) : null}
              {!hasTransactions ? 'Ready' : isPositive ? 'Surplus' : 'Deficit'}
            </span>
            <span className="text-slate-400 text-[9.5px] sm:text-[10px] hidden xs:inline">Live</span>
          </div>
        </div>
      </div>

      {/* 2. Total Inflow Card */}
      <div className="relative rounded-xl bg-white border border-slate-200/90 border-t-3 border-t-emerald-600 p-2.5 sm:p-3.5 shadow-2xs hover:shadow-xs transition duration-150 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate mr-1">
            Total Inflow
          </span>
          <div className="p-1 sm:p-1.5 rounded-lg bg-emerald-50 text-emerald-600 flex-shrink-0">
            <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
        </div>

        <div className="space-y-0.5 sm:space-y-1">
          <h3 className="text-base sm:text-xl lg:text-2xl font-black tracking-tight text-emerald-600 leading-tight truncate">
            +{formatCurrency(totalIncome)}
          </h3>
          <div className="flex items-center space-x-1 text-[10px] sm:text-xs text-slate-500 pt-0.5">
            <span className="font-bold text-slate-700 text-[10px] sm:text-[11px]">{incomeCount}</span>
            <span className="text-[9.5px] sm:text-[10.5px] text-slate-400 truncate">inflow {incomeCount === 1 ? 'item' : 'items'}</span>
          </div>
        </div>
      </div>

      {/* 3. Total Outflow Card */}
      <div className="relative rounded-xl bg-white border border-slate-200/90 border-t-3 border-t-rose-600 p-2.5 sm:p-3.5 shadow-2xs hover:shadow-xs transition duration-150 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate mr-1">
            Total Outflow
          </span>
          <div className="p-1 sm:p-1.5 rounded-lg bg-rose-50 text-rose-600 flex-shrink-0">
            <TrendingDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
        </div>

        <div className="space-y-0.5 sm:space-y-1">
          <h3 className="text-base sm:text-xl lg:text-2xl font-black tracking-tight text-rose-600 leading-tight truncate">
            -{formatCurrency(totalExpense)}
          </h3>
          <div className="flex items-center space-x-1 text-[10px] sm:text-xs text-slate-500 pt-0.5">
            <span className="font-bold text-slate-700 text-[10px] sm:text-[11px]">{expenseCount}</span>
            <span className="text-[9.5px] sm:text-[10.5px] text-slate-400 truncate">outflow {expenseCount === 1 ? 'item' : 'items'}</span>
          </div>
        </div>
      </div>

      {/* 4. Savings Rate Card */}
      <div className="relative rounded-xl bg-white border border-slate-200/90 border-t-3 border-t-violet-600 p-2.5 sm:p-3.5 shadow-2xs hover:shadow-xs transition duration-150 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate mr-1">
            Savings Ratio
          </span>
          <div className="p-1 sm:p-1.5 rounded-lg bg-violet-50 text-violet-600 flex-shrink-0">
            <PiggyBank className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-baseline justify-between">
            <h3 className="text-base sm:text-xl lg:text-2xl font-black tracking-tight text-slate-900 leading-tight">
              {savingsRate}%
            </h3>
            <span className={`text-[9px] sm:text-[10px] font-bold px-1 sm:px-1.5 py-0.2 rounded ${
              savingsRate >= 30 ? 'bg-emerald-50 text-emerald-700' :
              savingsRate > 0 ? 'bg-amber-50 text-amber-700' :
              'bg-slate-100 text-slate-600'
            }`}>
              {savingsRate >= 30 ? 'Healthy' : savingsRate > 0 ? 'Mod' : 'Low'}
            </span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-1 sm:h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                savingsRate >= 30 ? 'bg-emerald-500' :
                savingsRate > 0 ? 'bg-amber-500' :
                'bg-slate-300'
              }`}
              style={{ width: `${Math.min(Math.max(savingsRate, 0), 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

    </div>
  );
};
