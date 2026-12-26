import { isTauri } from '@tauri-apps/api/core';
import { check, type Update } from '@tauri-apps/plugin-updater';
import { relaunch } from '@tauri-apps/plugin-process';

export type UpdateCheckResult =
  | { kind: 'web' }
  | { kind: 'current' }
  | { kind: 'available'; update: Update };

export async function checkForAppUpdate(): Promise<UpdateCheckResult> {
  if (!isTauri()) return { kind: 'web' };
  const update = await check({ timeout: 20_000 });
  return update ? { kind: 'available', update } : { kind: 'current' };
}

export async function installAppUpdate(update: Update, onProgress?: (percent: number | null) => void) {
  let downloaded = 0;
  let total: number | undefined;

  await update.downloadAndInstall((event) => {
    if (event.event === 'Started') {
      total = event.data.contentLength ?? undefined;
      onProgress?.(0);
    } else if (event.event === 'Progress') {
      downloaded += event.data.chunkLength;
      onProgress?.(total ? Math.min(100, Math.round((downloaded / total) * 100)) : null);
    } else if (event.event === 'Finished') {
      onProgress?.(100);
    }
  });

  await relaunch();
}
