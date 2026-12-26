import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FolderOpen,
  File,
  Search,
  Star,
  Trash2,
  Plus,
  ArrowLeft,
  HardDrive,
  Clock,
  Compass
} from 'lucide-react';

export function FileExplorerModule() {
  const { files, currentFolderPath, setCurrentFolderPath, addFile, deleteFile, toggleFavoriteFile, addToast } = useApp();
  const [search, setSearch] = useState('');
  const [newFileName, setNewFileName] = useState('');

  const handleCreateFolder = () => {
    if (!newFileName) return;
    addFile({
      id: 'f_' + Math.random().toString(36).substr(2, 6),
      name: newFileName,
      path: `${currentFolderPath}/${newFileName}`,
      type: 'folder',
      size: 0,
      modified: new Date().toISOString().replace('T', ' ').substring(0, 16),
      category: 'document'
    });
    setNewFileName('');
  };

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Advanced File Explorer</h2>
          <p className="text-xs text-slate-400">Tabs, smart grouping, fast search, and Windows drive access</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-blue-500 w-64 shadow-inner"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="New folder..."
              value={newFileName}
              onChange={e => setNewFileName(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none shadow-inner"
            />
            <button
              onClick={handleCreateFolder}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 shadow-lg shadow-blue-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Explorer layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Quick Access */}
        <div className="glass-panel rounded-2xl p-4 space-y-4">
          <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-2">Quick Access</h4>
          <div className="space-y-1">
            <button onClick={() => setCurrentFolderPath('C:/Users/User/Documents')} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-white/5 transition-colors">
              <FolderOpen className="w-4 h-4 text-blue-400" />
              <span>Documents</span>
            </button>
            <button onClick={() => setCurrentFolderPath('C:/Projects')} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-white/5 transition-colors">
              <FolderOpen className="w-4 h-4 text-purple-400" />
              <span>Projects</span>
            </button>
            <button onClick={() => setCurrentFolderPath('C:/Pictures')} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-white/5 transition-colors">
              <FolderOpen className="w-4 h-4 text-emerald-400" />
              <span>Pictures</span>
            </button>
          </div>

          <h4 className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-2 pt-4">Drives</h4>
          <div className="space-y-1">
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-300 bg-slate-950/50 border border-white/5">
              <HardDrive className="w-4 h-4 text-amber-400" />
              <div className="flex-1">
                <p className="font-semibold text-white">Drive C: (NVMe)</p>
                <p className="text-[10px] text-slate-500">420 GB free</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-300 bg-slate-950/50 border border-white/5">
              <HardDrive className="w-4 h-4 text-amber-400" />
              <div className="flex-1">
                <p className="font-semibold text-white">Drive D: (Games)</p>
                <p className="text-[10px] text-slate-500">788 GB free</p>
              </div>
            </div>
          </div>
        </div>

        {/* Files Grid / List */}
        <div className="lg:col-span-3 glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-white/5 text-xs text-slate-400">
            <Compass className="w-4 h-4 text-blue-400" />
            <span className="font-mono text-white">{currentFolderPath}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredFiles.map(file => (
              <div
                key={file.id}
                className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between group relative"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    {file.type === 'folder' ? <FolderOpen className="w-5 h-5" /> : <File className="w-5 h-5" />}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleFavoriteFile(file.id)}
                      className="text-slate-500 hover:text-amber-400 transition-colors"
                    >
                      <Star className={`w-4 h-4 ${file.isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <button
                      onClick={() => deleteFile(file.id)}
                      className="text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h5 className="font-bold text-sm text-white truncate group-hover:text-blue-400 transition-colors">{file.name}</h5>
                  <p className="text-[10px] text-slate-400 mt-0.5">{file.modified}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
