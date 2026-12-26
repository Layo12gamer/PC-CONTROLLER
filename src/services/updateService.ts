import { invoke, isTauri } from '@tauri-apps/api/core';

export interface FrontendUpdate {
  version: string;
  archiveUrl: string;
  sha256: string;
  commit: string;
  notes: string;
}

export type UpdateCheckResult =
  | { kind: 'web' }
  | { kind: 'current' }
  | { kind: 'available'; update: FrontendUpdate };

export async function checkForAppUpdate(): Promise<UpdateCheckResult> {
  if (!isTauri()) return { kind: 'web' };
  const update = await invoke<FrontendUpdate | null>('check_frontend_update');
  return update ? { kind: 'available', update } : { kind: 'current' };
}

export async function installAppUpdate(update: FrontendUpdate): Promise<void> {
  if (!isTauri()) throw new Error('El actualizador solo funciona en la aplicación de Windows.');
  await invoke('install_frontend_update', { update });
  window.location.reload();
}
