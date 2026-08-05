import React from 'react';
import { Loader2, Database } from 'lucide-react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-amber-100 shadow-sm my-6 text-center">
      <div className="relative mb-4">
        <div className="w-16 h-16 rounded-full border-4 border-amber-100 border-t-amber-600 animate-spin flex items-center justify-center"></div>
        <Database className="w-6 h-6 text-amber-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <h3 className="text-lg font-semibold text-stone-800 mb-1">
        Executing GraphQL <code className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-sm font-mono border border-amber-200">useQuery</code>
      </h3>
      <p className="text-sm text-stone-500 max-w-md">
        Fetching food categories schema from GraphQL API endpoint...
      </p>

      {/* Skeleton Filter Chips Loading Placeholder */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-6 max-w-xl w-full opacity-60">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-10 w-28 bg-stone-200 rounded-full animate-pulse"
          />
        ))}
      </div>
    </div>
  );
};
