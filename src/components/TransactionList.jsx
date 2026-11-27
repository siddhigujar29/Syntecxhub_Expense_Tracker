import React, { useState } from 'react';
import {
  Edit3,
  Trash2,
  Calendar,
  CreditCard,
  FileText,
  Inbox,
  Plus
} from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getCategoryMeta } from '../utils/categoryIcons';

export const TransactionList = ({
  transactions,
  isLoading,
  onEdit,
  onDelete,
  onOpenAddModal
}) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="animate-pulse p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 bg-slate-100 rounded-lg"></div>
                <div className="space-y-1">
                  <div className="h-3.5 bg-slate-200 rounded w-28"></div>
                  <div className="h-2.5 bg-slate-100 rounded w-16"></div>
                </div>
              </div>
              <div className="h-5 bg-slate-100 rounded w-20"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Clean, professional empty state
  if (!transactions || transactions.length === 0) {
    return (
      <div className="rounded-xl bg-white border border-slate-200/90 p-8 text-center shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-2.5 text-indigo-600">
          <Inbox className="h-6 w-6 stroke-[1.75]" />
        </div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1">
          No Transactions Recorded
        </h4>
        <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
          Your ledger is empty. Click below to add your first expense or income.
        </p>
        
        <button
          onClick={onOpenAddModal}
          className="inline-flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Transaction</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {transactions.map((tx) => {
        const isIncome = tx.type === 'income';
        const meta = getCategoryMeta(tx.category, tx.type);
        const Icon = meta.Icon;
        const isConfirmingDelete = deleteConfirmId === tx.id;

        return (
          <div
            key={tx.id}
            className="p-3.5 sm:p-4 rounded-xl bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 shadow-2xs transition duration-150 flex flex-col justify-between gap-2.5"
          >
            {/* Top Row: Icon + Title & Category Badge in Right-Side Corner */}
            <div className="flex items-start justify-between gap-2">
              {/* Left: Icon & Title/Date */}
              <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                <div
                  className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-white shadow-2xs`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                    {tx.title}
                  </h4>

                  <div className="flex items-center space-x-2 text-[11px] text-slate-500 mt-0.5 flex-wrap">
                    <span className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3 text-slate-400" />
                      <span>{formatDate(tx.date)}</span>
                    </span>
                    {tx.paymentMethod && (
                      <span className="flex items-center space-x-1">
                        <CreditCard className="h-3 w-3 text-slate-400" />
                        <span>{tx.paymentMethod}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side Corner: Category Badge (e.g. Transportation / Salary & Wages) */}
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold border flex-shrink-0 shadow-2xs ${meta.badgeBg}`}>
                {meta.name}
              </span>
            </div>

            {/* Bottom Row: Notes on Left | Amount & Colored Edit / Delete Buttons on Right */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-0.5 gap-2">
              {/* Left: Notes or Type */}
              <div className="min-w-0 flex-1">
                {tx.notes ? (
                  <span className="flex items-center space-x-1 text-[11px] text-slate-500 truncate" title={tx.notes}>
                    <FileText className="h-3 w-3 flex-shrink-0 text-slate-400" />
                    <span className="truncate">{tx.notes}</span>
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    {tx.type}
                  </span>
                )}
              </div>

              {/* Right: Amount & Colored Action Buttons */}
              <div className="flex items-center space-x-2.5 flex-shrink-0">
                <p
                  className={`text-sm sm:text-base font-black tracking-tight ${
                    isIncome ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
                </p>

                {/* Colored Action Buttons */}
                <div className="flex items-center space-x-1.5">
                  {isConfirmingDelete ? (
                    <div className="flex items-center space-x-1 bg-rose-50 border border-rose-200 rounded-lg p-0.5 animate-fadeIn">
                      <button
                        onClick={() => {
                          onDelete(tx.id);
                          setDeleteConfirmId(null);
                        }}
                        className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold rounded-md cursor-pointer"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-1.5 py-1 text-slate-600 hover:text-slate-900 text-[11px] font-medium rounded-md cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Colored Edit Button (Indigo) */}
                      <button
                        onClick={() => onEdit(tx)}
                        title="Edit transaction"
                        className="p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-200/80 transition cursor-pointer shadow-2xs"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>

                      {/* Colored Delete Button (Rose/Red) */}
                      <button
                        onClick={() => setDeleteConfirmId(tx.id)}
                        title="Delete transaction"
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/80 transition cursor-pointer shadow-2xs"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

          </div>
        );
      })}
    </div>
  );
};
