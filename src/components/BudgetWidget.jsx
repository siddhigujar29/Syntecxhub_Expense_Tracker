import React, { useState } from 'react';
import { Target, AlertTriangle, CheckCircle2, Sliders } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const BudgetWidget = ({
  monthlyBudget,
  onUpdateBudget,
  totalExpense,
  onTriggerConfetti
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempBudget, setTempBudget] = useState(monthlyBudget);

  const percentageUsed = monthlyBudget > 0 ? Math.round((totalExpense / monthlyBudget) * 100) : 0;
  const remaining = monthlyBudget - totalExpense;
  const isOverBudget = remaining < 0;

  const handleSave = (e) => {
    e.preventDefault();
    const val = parseFloat(tempBudget);
    if (!isNaN(val) && val > 0) {
      onUpdateBudget(val);
      setIsEditing(false);
      if (remaining > 0 && onTriggerConfetti) {
        onTriggerConfetti();
      }
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-5.5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
            <Target className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">Monthly Budget Target</h4>
            <p className="text-xs text-slate-500">Spending cap tracker</p>
          </div>
        </div>

        <button
          onClick={() => {
            setTempBudget(monthlyBudget);
            setIsEditing(!isEditing);
          }}
          className="flex items-center space-x-1 text-xs text-indigo-600 font-bold px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 transition cursor-pointer"
        >
          <Sliders className="h-3.5 w-3.5" />
          <span>{isEditing ? 'Cancel' : 'Set Limit'}</span>
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="flex items-center gap-2 mb-3.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-slate-600 text-xs font-bold">₹</span>
          <input
            type="number"
            min="100"
            step="100"
            value={tempBudget}
            onChange={(e) => setTempBudget(e.target.value)}
            className="w-full bg-transparent text-slate-900 text-xs focus:outline-none font-bold"
            placeholder="Enter budget (₹)..."
            autoFocus
          />
          <button
            type="submit"
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold cursor-pointer"
          >
            Save
          </button>
        </form>
      ) : null}

      {/* Progress & Numbers */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Spent</p>
            <p className="text-base sm:text-lg font-extrabold text-slate-900">
              {formatCurrency(totalExpense)}{' '}
              <span className="text-xs font-normal text-slate-400">/ {formatCurrency(monthlyBudget)}</span>
            </p>
          </div>

          <div className="text-right">
            <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
              {isOverBudget ? 'Exceeded by' : 'Remaining'}
            </p>
            <p className={`text-sm sm:text-base font-extrabold ${isOverBudget ? 'text-rose-600' : 'text-emerald-600'}`}>
              {formatCurrency(Math.abs(remaining))}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isOverBudget
                ? 'bg-rose-500'
                : percentageUsed > 80
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${Math.min(percentageUsed, 100)}%` }}
          ></div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <span className="text-slate-500">
            <span className="font-bold text-slate-800">{percentageUsed}%</span> consumed
          </span>

          {isOverBudget ? (
            <span className="flex items-center text-rose-600 font-bold space-x-1">
              <AlertTriangle className="h-3.5 w-3.5 mr-0.5" />
              Exceeded
            </span>
          ) : percentageUsed >= 85 ? (
            <span className="flex items-center text-amber-600 font-bold space-x-1">
              <AlertTriangle className="h-3.5 w-3.5 mr-0.5" />
              Warning (85%+)
            </span>
          ) : (
            <span className="flex items-center text-emerald-600 font-bold space-x-1">
              <CheckCircle2 className="h-3.5 w-3.5 mr-0.5" />
              On Track
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
