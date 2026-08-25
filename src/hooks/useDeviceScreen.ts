import { useState, useEffect } from 'react';
import {
  calculateDeviceMetrics,
  getCurrentScreenMetrics,
  DeviceScreenMetrics,
} from '../utils/screenAdapter';

export function useDeviceScreen(): DeviceScreenMetrics {
  const [metrics, setMetrics] = useState<DeviceScreenMetrics>(() => getCurrentScreenMetrics());

  useEffect(() => {
    // Initial compute on mount
    setMetrics(calculateDeviceMetrics());

    const handleUpdate = (e: any) => {
      if (e?.detail) {
        setMetrics(e.detail);
      } else {
        setMetrics(calculateDeviceMetrics());
      }
    };

    window.addEventListener('screen-metrics-changed', handleUpdate);
    window.addEventListener('resize', handleUpdate, { passive: true });
    window.addEventListener('orientationchange', handleUpdate, { passive: true });

    return () => {
      window.removeEventListener('screen-metrics-changed', handleUpdate);
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('orientationchange', handleUpdate);
    };
  }, []);

  return metrics;
}
