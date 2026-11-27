import React from 'react';
import {
  Plus,
  Download,
  Trash2,
  IndianRupee
} from 'lucide-react';

export const Navbar = ({
  onOpenAddModal,
  onClearAllData,
  onExportCSV,
  totalTransactions
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/95 border-b border-slate-200/90 shadow-2xs w-full">
      <div className="w-full px-5 sm:px-8 h-16 sm:h-17 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="h-9.5 w-9.5 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-600 to-violet-600 flex items-center justify-center shadow-xs">
            <IndianRupee className="h-5 w-5 text-white stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
                Expense Tracker
              </span>

            </div>
            <p className="text-xs text-slate-500 hidden sm:block leading-none mt-0.5">
              Daily Expense & Income Manager
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          {/* Export CSV */}
          {totalTransactions > 0 && (
            <button
              onClick={onExportCSV}
              title="Export transactions to CSV"
              className="hidden sm:flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              <span>Export CSV</span>
            </button>
          )}

          {/* Clear Data Button */}
          {totalTransactions > 0 && (
            <button
              onClick={onClearAllData}
              title="Clear all records"
              className="flex items-center space-x-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />

            </button>
          )}

          {/* Add Transaction Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center space-x-1 sm:space-x-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer flex-shrink-0"
          >
            <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.5]" />
            <span>Add Record</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-white/20 rounded font-mono">N</kbd>
          </button>
        </div>
      </div>
    </header>
  );
};
