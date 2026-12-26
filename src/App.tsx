/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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

function MainLayout() {
  const { activeModule, theme } = useApp();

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
    <div
      className="app-shell flex h-screen w-screen overflow-hidden text-slate-100 relative bg-slate-950 font-sans select-none"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, ${theme.glassOpacity}), rgba(2, 6, 23, 0.95)), url(${theme.wallpaperUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {renderModule()}
          </div>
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
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
