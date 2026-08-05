import React from 'react';
import { AlertCircle, RefreshCw, ServerOff } from 'lucide-react';

interface ErrorMessageProps {
  error: Error | string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ error, onRetry }) => {
  const message = typeof error === 'string' ? error : error?.message || 'An unexpected GraphQL error occurred.';

  return (
    <div className="bg-red-50/90 border border-red-200 rounded-2xl p-6 my-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-red-100 rounded-xl text-red-600 flex-shrink-0">
          <ServerOff className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-200">
              <AlertCircle className="w-3.5 h-3.5" /> GraphQL useQuery Failure
            </span>
          </div>
          <h3 className="text-base font-bold text-red-900 mb-1">
            Failed to fetch food categories
          </h3>
          <p className="text-sm text-red-700 mb-4 font-mono bg-red-100/50 p-3 rounded-lg border border-red-200/60 leading-relaxed break-words">
            {message}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {onRetry && (
              <button
                onClick={onRetry}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm font-medium rounded-xl shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 animate-spin-hover" />
                Retry useQuery Request
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
