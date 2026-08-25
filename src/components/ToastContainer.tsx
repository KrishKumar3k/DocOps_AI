import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useDocOps();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const getIcon = () => {
          switch (toast.type) {
            case 'success':
              return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
            case 'error':
              return <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />;
            case 'warning':
              return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />;
            case 'info':
            default:
              return <Info className="w-4 h-4 text-brand-600 shrink-0" />;
          }
        };

        const getBorder = () => {
          switch (toast.type) {
            case 'success':
              return 'border-emerald-200 bg-white';
            case 'error':
              return 'border-rose-200 bg-white';
            case 'warning':
              return 'border-amber-200 bg-white';
            case 'info':
            default:
              return 'border-slate-200 bg-white';
          }
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3 rounded-lg border shadow-lg flex items-center justify-between space-x-3 text-xs text-slate-800 animate-in slide-in-from-bottom-3 duration-200 ${getBorder()}`}
          >
            <div className="flex items-center space-x-2.5">
              {getIcon()}
              <span className="font-medium">{toast.title}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
