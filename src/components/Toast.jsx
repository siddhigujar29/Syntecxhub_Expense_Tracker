import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div className="fixed bottom-16 sm:bottom-5 right-3.5 sm:right-5 z-50 animate-slideUp">
      <div
        className={`flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl shadow-lg border backdrop-blur-md ${
          isError
            ? 'bg-rose-50 border-rose-200 text-rose-800'
            : isInfo
            ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
        }`}
      >
        {isError ? (
          <AlertCircle className="h-4 w-4 text-rose-600 flex-shrink-0" />
        ) : isInfo ? (
          <Info className="h-4 w-4 text-indigo-600 flex-shrink-0" />
        ) : (
          <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
        )}

        <div className="text-xs font-semibold pr-1">
          {toast.message}
        </div>

        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 p-0.5 rounded transition"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
