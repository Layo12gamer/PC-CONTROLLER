/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { isTauri } from '@tauri-apps/api/core';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { FloatingMusicWidget } from './components/FloatingMusicWidget';
import { CommandPalette } from './components/CommandPalette';
import { ToastContainer } from './components/ToastContainer';
import { UpdateBootstrap } from './components/UpdateBootstrap';
import { DashboardModule } from './modules/DashboardModule';
import { PerformanceModule } from './modules/PerformanceModule';
import { ProcessManagerModule } from './modules/ProcessManagerModule';
import { GamingModule } from './modules/GamingModule';
import { FileExplorerModule } from './modules/FileExplorerModule';
import { MusicCenterModule } from './modules/MusicCenterModule';
import { WidgetsModule } from './modules/WidgetsModule';
import { PersonalizationModule } from './modules/PersonalizationModule';
import { QuickToolsModule } from './modules/QuickToolsModule';
import { AutomationModule } from './modules/AutomationModule';
import { WorkshopModule } from './modules/WorkshopModule';
import { SettingsModule } from './modules/SettingsModule';
import { ModuleId } from './types';

function MainLayout() {
  const { activeModule, setActiveModule } = useApp();

  useEffect(() => {
    if (!isTauri()) return;
    let unlisten: (() => void) | undefined;
    listen<string>('tray:navigate', event => {
      const allowed: ModuleId[] = ['dashboard', 'performance', 'process-manager', 'settings'];
      if (allowed.includes(event.payload as ModuleId)) setActiveModule(event.payload as ModuleId);
    }).then(fn => { unlisten = fn; }).catch(() => undefined);
    return () => unlisten?.();
  }, [setActiveModule]);

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard': return <DashboardModule />;
      case 'performance': return <PerformanceModule />;
      case 'process-manager': return <ProcessManagerModule />;
      case 'gaming': return <GamingModule />;
      case 'file-explorer': return <FileExplorerModule />;
      case 'music-center': return <MusicCenterModule />;
      case 'widgets': return <WidgetsModule />;
      case 'personalization': return <PersonalizationModule />;
      case 'quick-tools': return <QuickToolsModule />;
      case 'automation': return <AutomationModule />;
      case 'workshop': return <WorkshopModule />;
      case 'settings': return <SettingsModule />;
      default: return <DashboardModule />;
    }
  };

  return (
    <div className="app-shell flex h-screen w-screen overflow-hidden text-slate-100 relative font-sans select-none">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto px-5 py-4 custom-scrollbar">
          <div className="max-w-[1360px] mx-auto w-full">{renderModule()}</div>
        </main>
      </div>
      <FloatingMusicWidget />
      <CommandPalette />
      <ToastContainer />
      <UpdateBootstrap />
    </div>
  );
}

export default function App() {
  return <AppProvider><MainLayout /></AppProvider>;
}
