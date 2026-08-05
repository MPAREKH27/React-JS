import React from 'react';
import { UtensilsCrossed, Database, Cpu } from 'lucide-react';

export const PageHeader: React.FC = () => {
  return (
    <header className="py-8 border-b border-stone-200/80 mb-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 border border-amber-200 text-xs font-bold mb-3 shadow-2xs">
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-700" />
            Gourmet Food Market & Menu Directory
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight leading-tight">
            Culinary Food Categories
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-1.5 max-w-2xl leading-relaxed">
            Categories fetched via GraphQL <code className="px-1.5 py-0.5 bg-stone-100 text-amber-800 rounded font-mono text-xs font-bold border border-stone-200">useQuery</code> hook. Filter food items in real time by clicking any chip below.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200/90 shadow-2xs">
          <div className="p-2.5 bg-white rounded-xl shadow-2xs border border-stone-200 text-amber-600">
            <Database className="w-5 h-5" />
          </div>
          <div className="text-xs">
            <span className="block font-bold text-stone-800">Apollo Client v3.14</span>
            <span className="text-stone-500 font-mono flex items-center gap-1">
              <Cpu className="w-3 h-3 text-emerald-600" /> GraphQL useQuery Active
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
