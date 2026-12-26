import { useEffect } from 'react';
import { isTauri } from '@tauri-apps/api/core';
import { checkForAppUpdate } from '../services/updateService';

export function UpdateBootstrap() {
  useEffect(() => {
    if (!isTauri()) return;
    let disposed = false;
    const checkSilently = async () => {
      try {
        const result = await checkForAppUpdate();
        if (!disposed && result.kind === 'available') {
          window.dispatchEvent(new CustomEvent('pc-control-update-found'));
        }
      } catch (error) {
        console.warn('[PC Control Center] Background update check failed:', error);
      }
    };
    const startupTimer = window.setTimeout(checkSilently, 4500);
    const interval = window.setInterval(checkSilently, 6 * 60 * 60 * 1000);
    return () => {
      disposed = true;
      window.clearTimeout(startupTimer);
      window.clearInterval(interval);
    };
  }, []);
  return null;
}
