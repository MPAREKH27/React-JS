import React, { useState, useEffect } from 'react';
import { Search, Code2, Layers, CheckCircle2, RefreshCw, FileText, ChevronRight, HelpCircle, Eye } from 'lucide-react';

interface TypeField {
  name: string;
  description?: string;
  type: {
    kind: string;
    name?: string;
    ofType?: {
      kind: string;
      name?: string;
      ofType?: {
        kind: string;
        name?: string;
      };
    };
  };
  args?: Array<{
    name: string;
    type: {
      kind: string;
      name?: string;
      ofType?: {
        name?: string;
        kind: string;
      };
    };
  }>;
}

interface IntrospectionType {
  name: string;
  kind: string;
  description?: string;
  fields?: TypeField[];
}

export const IntrospectionBrowser: React.FC = () => {
  const [types, setTypes] = useState<IntrospectionType[]>([]);
  const [selectedType, setSelectedType] = useState<IntrospectionType | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'visual' | 'json'>('visual');
  const [rawIntrospection, setRawIntrospection] = useState<any>(null);

  const fetchIntrospection = async () => {
    setLoading(true);
    try {
      const introspectionQuery = `
        query IntrospectSchema {
          __schema {
            queryType { name }
            mutationType { name }
            types {
              name
              kind
              description
              fields(includeDeprecated: true) {
                name
                description
                args {
                  name
                  type {
                    kind
                    name
                    ofType {
                      kind
                      name
                      ofType {
                        kind
                        name
                      }
                    }
                  }
                }
                type {
                  kind
                  name
                  ofType {
                    kind
                    name
                    ofType {
                      kind
                      name
                    }
                  }
                }
              }
            }
          }
        }
      `;

      const res = await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: introspectionQuery }),
      });

      const data = await res.json();
      setRawIntrospection(data);

      if (data.data?.__schema?.types) {
        const schemaTypes: IntrospectionType[] = data.data.__schema.types;
        setTypes(schemaTypes);
        // Default select Playlist or Query
        const defaultType =
          schemaTypes.find((t) => t.name === 'Playlist') ||
          schemaTypes.find((t) => t.name === 'Query') ||
          schemaTypes[0];
        setSelectedType(defaultType);
      }
    } catch (err) {
      console.error('Introspection fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntrospection();
  }, []);

  const formatTypeName = (typeObj: any): string => {
    if (!typeObj) return 'Unknown';
    if (typeObj.kind === 'NON_NULL') {
      return `${formatTypeName(typeObj.ofType)}!`;
    }
    if (typeObj.kind === 'LIST') {
      return `[${formatTypeName(typeObj.ofType)}]`;
    }
    return typeObj.name || 'Unknown';
  };

  // Filter out internal built-ins if desired, or highlight user types
  const filteredTypes = types.filter((t) => {
    if (searchQuery.trim() === '') return true;
    return t.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const userDefinedTypes = filteredTypes.filter(
    (t) => !t.name.startsWith('__') && !['String', 'Int', 'Float', 'Boolean', 'ID'].includes(t.name)
  );

  const scalarTypes = filteredTypes.filter((t) =>
    ['String', 'Int', 'Float', 'Boolean', 'ID'].includes(t.name)
  );

  const introspectionBuiltIns = filteredTypes.filter((t) => t.name.startsWith('__'));

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">GraphQL Schema Introspection Inspector</h2>
          </div>
          <p className="text-xs text-slate-400">
            Step 5 Exercise: Explore all schema types, field signatures, nullability rules, and arguments generated via GraphQL <code className="text-cyan-300 font-mono">__schema</code> introspection.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center text-xs">
            <button
              onClick={() => setViewMode('visual')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                viewMode === 'visual' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Visual Type Tree
            </button>
            <button
              onClick={() => setViewMode('json')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                viewMode === 'json' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Raw Introspection JSON
            </button>
          </div>

          <button
            onClick={fetchIntrospection}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-colors"
            title="Refresh Introspection"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {viewMode === 'json' ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <pre className="p-4 bg-slate-950 text-cyan-300 font-mono text-xs rounded-xl overflow-auto max-h-[550px]">
            {JSON.stringify(rawIntrospection, null, 2)}
          </pre>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-h-[500px]">
          {/* Left Sidebar: Type Selector */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4 flex flex-col">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search types (Playlist, Song...)"
                className="w-full pl-9 pr-3 py-1.5 bg-slate-950 text-xs text-white rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 max-h-[480px] pr-1">
              {/* Domain Application Types */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                  App Domain Types ({userDefinedTypes.length})
                </span>
                {userDefinedTypes.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setSelectedType(t)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                      selectedType?.name === t.name
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-cyan-300" />
                      <span>{t.name}</span>
                    </div>
                    <span className="text-[10px] opacity-75 font-mono">{t.kind}</span>
                  </button>
                ))}
              </div>

              {/* Scalars */}
              <div className="space-y-1 pt-2 border-t border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                  Scalar Types
                </span>
                {scalarTypes.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setSelectedType(t)}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                      selectedType?.name === t.name
                        ? 'bg-cyan-600 text-white'
                        : 'text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    <span>{t.name}</span>
                    <span className="text-[10px] text-cyan-400 font-sans">Scalar</span>
                  </button>
                ))}
              </div>

              {/* Built-ins */}
              <div className="space-y-1 pt-2 border-t border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                  Introspection Built-ins
                </span>
                {introspectionBuiltIns.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setSelectedType(t)}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                      selectedType?.name === t.name
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-500 hover:bg-slate-800'
                    }`}
                  >
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Area: Selected Type Details & Fields */}
          <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            {selectedType ? (
              <div className="space-y-6">
                {/* Type Title */}
                <div className="border-b border-slate-800 pb-4 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono text-xs font-bold rounded-lg">
                      {selectedType.kind}
                    </span>
                    <h3 className="text-xl font-extrabold text-white">{selectedType.name}</h3>
                  </div>
                  {selectedType.description && (
                    <p className="text-xs text-slate-400 italic">{selectedType.description}</p>
                  )}
                </div>

                {/* Fields Table */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400" /> Fields in {selectedType.name}
                  </h4>

                  {!selectedType.fields || selectedType.fields.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center bg-slate-950 rounded-xl border border-slate-800">
                      No fields defined for scalar type {selectedType.name}.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {selectedType.fields.map((field) => (
                        <div
                          key={field.name}
                          className="p-4 bg-slate-950 border border-slate-800/80 rounded-xl space-y-2 hover:border-slate-700 transition-colors"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-bold text-pink-400">
                                {field.name}
                              </span>
                              {field.args && field.args.length > 0 && (
                                <span className="text-xs font-mono text-slate-400">
                                  (
                                  {field.args.map((a, idx) => (
                                    <span key={a.name}>
                                      <span className="text-amber-300">{a.name}</span>: {' '}
                                      <span className="text-cyan-300">{formatTypeName(a.type)}</span>
                                      {idx < field.args!.length - 1 ? ', ' : ''}
                                    </span>
                                  ))}
                                  )
                                </span>
                              )}
                              <span className="text-xs font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/50">
                                : {formatTypeName(field.type)}
                              </span>
                            </div>
                          </div>

                          {field.description && (
                            <p className="text-xs text-slate-400">{field.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-500 text-xs">
                Select a type from the left menu to inspect its fields.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
