import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  X,
  PlusCircle,
  Save,
  RotateCcw,
  AlertCircle
} from 'lucide-react';
import { CATEGORIES, PAYMENT_METHODS } from '../constants/categories';

export const ExpenseFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  currency
}) => {
  // useState for managing form inputs
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  // useRef for form field focus management
  const titleInputRef = useRef(null);
  const amountInputRef = useRef(null);

  // Sync state if editing an existing record, or reset for new record
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setAmount(initialData.amount ? initialData.amount.toString() : '');
      setType(initialData.type || 'expense');
      setCategory(initialData.category || 'food');
      setDate(initialData.date || new Date().toISOString().split('T')[0]);
      setPaymentMethod(initialData.paymentMethod || PAYMENT_METHODS[0]);
      setNotes(initialData.notes || '');
      setErrors({});
    } else {
      setTitle('');
      setAmount('');
      setType('expense');
      setCategory('food');
      setDate(new Date().toISOString().split('T')[0]);
      setPaymentMethod(PAYMENT_METHODS[0]);
      setNotes('');
      setErrors({});
    }
  }, [initialData, isOpen]);

  // Apply useRef: Focus management when modal opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        titleInputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleTypeChange = (newType) => {
    setType(newType);
    if (newType === 'expense') {
      setCategory('food');
    } else {
      setCategory('salary');
    }
  };

  const handleReset = useCallback(() => {
    setTitle('');
    setAmount('');
    setType('expense');
    setCategory('food');
    setDate(new Date().toISOString().split('T')[0]);
    setPaymentMethod(PAYMENT_METHODS[0]);
    setNotes('');
    setErrors({});
    titleInputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title / description is required';
    }

    const numAmount = parseFloat(amount);
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      newErrors.amount = 'Please enter a valid positive amount';
    }

    if (!date) {
      newErrors.date = 'Date is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      if (newErrors.title) {
        titleInputRef.current?.focus();
      } else if (newErrors.amount) {
        amountInputRef.current?.focus();
      }
      return;
    }

    onSubmit({
      id: initialData ? initialData.id : undefined,
      title: title.trim(),
      amount: numAmount,
      type,
      category,
      date,
      paymentMethod,
      notes: notes.trim()
    });

    onClose();
  };

  if (!isOpen) return null;

  const currentCategories = CATEGORIES[type] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-xs transition-all animate-fadeIn">
      {/* Modal / Bottom Drawer */}
      <div
        className="w-full sm:max-w-md bg-white border border-slate-200 rounded-t-3xl sm:rounded-3xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col transform transition-all animate-slideUp"
        role="dialog"
        aria-modal="true"
      >
        {/* Mobile Drag Indicator */}
        <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mt-2 sm:hidden"></div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center space-x-2">
            <div className={`p-2 rounded-xl ${type === 'expense' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
              {initialData ? <Save className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {initialData ? 'Edit Record' : 'Add Record'}
              </h3>
              <p className="text-[11px] text-slate-500">
                {initialData ? 'Update details of entry' : 'Log a new income or expense'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Form Body with compact spacing */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3.5 overflow-y-auto text-xs sm:text-sm">
          
          {/* Segmented Toggle */}
          <div>
            <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
              <button
                type="button"
                onClick={() => handleTypeChange('expense')}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                  type === 'expense'
                    ? 'bg-rose-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Expense (-)</span>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('income')}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                  type === 'income'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Income (+)</span>
              </button>
            </div>
          </div>

          {/* Title - with useRef */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-slate-700">
                Title / Description <span className="text-rose-500">*</span>
              </label>
              <span className="text-[9px] text-indigo-600 font-mono">useRef focused</span>
            </div>
            <input
              ref={titleInputRef}
              type="text"
              placeholder="e.g. Groceries, Coffee, Salary"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: null }));
              }}
              className={`w-full bg-slate-50 border ${
                errors.title ? 'border-rose-500 ring-1 ring-rose-500/40' : 'border-slate-200 focus:border-indigo-500'
              } rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition`}
            />
            {errors.title && (
              <p className="mt-0.5 flex items-center text-[11px] text-rose-500">
                <AlertCircle className="h-3 w-3 mr-1" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Amount and Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Amount (₹) <span className="text-rose-500">*</span>
              </label>
              <input
                ref={amountInputRef}
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: null }));
                }}
                className={`w-full bg-slate-50 border ${
                  errors.amount ? 'border-rose-500 ring-1 ring-rose-500/40' : 'border-slate-200 focus:border-indigo-500'
                } rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition font-bold`}
              />
              {errors.amount && (
                <p className="mt-0.5 flex items-center text-[10px] text-rose-500">
                  <AlertCircle className="h-3 w-3 mr-0.5" />
                  {errors.amount}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-2.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition"
              />
            </div>
          </div>

          {/* Category & Payment Method */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-2.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition cursor-pointer"
              >
                {currentCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Payment Mode
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-2.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition cursor-pointer"
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Notes (Optional)
            </label>
            <textarea
              rows="2"
              placeholder="Any details or tags..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl px-3 py-1.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition resize-none"
            ></textarea>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center space-x-1 text-slate-500 hover:text-slate-800 px-2 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-100 transition cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs transition cursor-pointer ${
                  type === 'expense'
                    ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30'
                    : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30'
                }`}
              >
                {initialData ? <Save className="h-3.5 w-3.5" /> : <PlusCircle className="h-3.5 w-3.5" />}
                <span>{initialData ? 'Update' : 'Save'}</span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};
