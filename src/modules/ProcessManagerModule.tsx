import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  Search,
  Trash2,
  PauseCircle,
  PlayCircle,
  ShieldAlert,
  Filter
} from 'lucide-react';

export function ProcessManagerModule() {
  const { processes, killProcess, suspendProcess } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filtered = processes.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Process Manager</h2>
          <p className="text-xs text-slate-400">Smart resource allocation, background app governance, and safe termination</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search process..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-blue-500 w-64 shadow-inner"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs focus:outline-none shadow-inner"
          >
            <option value="all">All Categories</option>
            <option value="app">Apps</option>
            <option value="game">Games</option>
            <option value="system">System</option>
          </select>
        </div>
      </div>

      {/* Process Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-slate-950/40 text-[11px] text-slate-400 uppercase font-semibold">
                <th className="py-3 px-4">Process / Name</th>
                <th className="py-3 px-4">PID</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">CPU %</th>
                <th className="py-3 px-4">Memory (MB)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map(proc => (
                <tr key={proc.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-medium text-white flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{proc.name}</span>
                    {proc.isProtected && (
                      <span className="text-[10px] bg-blue-950 text-blue-400 px-1.5 py-0.5 rounded border border-blue-800">Protected</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-400">{proc.pid}</td>
                  <td className="py-3 px-4 capitalize text-slate-300">{proc.category}</td>
                  <td className="py-3 px-4 font-mono text-white">{proc.cpu}%</td>
                  <td className="py-3 px-4 font-mono text-slate-300">{proc.memory} MB</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      proc.status === 'running' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50' : 'bg-amber-950 text-amber-400 border border-amber-800/50'
                    }`}>
                      {proc.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => suspendProcess(proc.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                        title={proc.status === 'suspended' ? 'Resume' : 'Suspend'}
                      >
                        {proc.status === 'suspended' ? <PlayCircle className="w-3.5 h-3.5" /> : <PauseCircle className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => killProcess(proc.id)}
                        disabled={proc.isProtected}
                        className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 transition-colors disabled:opacity-40"
                        title="End Task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
