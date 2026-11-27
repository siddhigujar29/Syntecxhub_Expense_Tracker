import React from 'react';
import { PieChart } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { getCategoryMeta } from '../utils/categoryIcons';

export const CategoryBreakdown = ({
  categoryStats,
  totalExpense
}) => {
  if (!categoryStats || categoryStats.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200/90 p-6 text-center shadow-xs">
        <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center mx-auto mb-2 text-slate-400">
          <PieChart className="h-5 w-5" />
        </div>
        <h4 className="text-xs sm:text-sm font-bold text-slate-800 mb-0.5">No Category Outflow</h4>
        <p className="text-xs text-slate-500">
          Add expenses to see category distribution.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-5.5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-pink-50 text-pink-600">
            <PieChart className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">Expense Distribution</h4>
            <p className="text-xs text-slate-500">Breakdown by category</p>
          </div>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
          {categoryStats.length} {categoryStats.length === 1 ? 'Category' : 'Categories'}
        </span>
      </div>

      <div className="space-y-3.5">
        {categoryStats.map((stat) => {
          const meta = getCategoryMeta(stat.categoryId, 'expense');
          const Icon = meta.Icon;

          return (
            <div key={stat.categoryId} className="group">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center space-x-2">
                  <div className={`p-1.5 rounded-lg bg-gradient-to-br ${meta.color} text-white shadow-2xs`}>
                    <Icon className="h-3 w-3" />
                  </div>
                  <span className="font-bold text-slate-800 text-xs sm:text-sm group-hover:text-indigo-600 transition">
                    {meta.name}
                  </span>
                  <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                    ({stat.count})
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="font-black text-slate-900 text-xs sm:text-sm">
                    {formatCurrency(stat.total)}
                  </span>
                  <span className="text-xs font-bold text-slate-500 w-8 text-right">
                    {stat.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${meta.color} transition-all duration-500`}
                  style={{ width: `${Math.min(stat.percentage, 100)}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
