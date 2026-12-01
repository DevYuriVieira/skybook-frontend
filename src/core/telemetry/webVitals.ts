export interface WebVitalsSnapshot {
  lcpMs: number | null;
  cls: number;
  inpMs: number | null;
  navigationRoute: string;
}

declare global {
  interface Window {
    __SKYBOOK_VITALS__?: WebVitalsSnapshot;
  }
}

function sendBeaconSnapshot(snapshot: WebVitalsSnapshot): void {
  const endpoint = import.meta.env?.VITE_TELEMETRY_URL as string | undefined;
  if (!endpoint || typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
    return;
  }
  try {
    const blob = new Blob([JSON.stringify(snapshot)], { type: 'application/json' });
    navigator.sendBeacon(endpoint, blob);
  } catch {
    // Non-fatal telemetry failure
  }
}

export function initWebVitals(): WebVitalsSnapshot {
  const snapshot: WebVitalsSnapshot = {
    lcpMs: null,
    cls: 0,
    inpMs: null,
    navigationRoute: typeof window !== 'undefined' ? window.location.pathname : '/',
  };

  if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') {
    return snapshot;
  }

  window.__SKYBOOK_VITALS__ = snapshot;
  const supported = Array.isArray(PerformanceObserver.supportedEntryTypes)
    ? PerformanceObserver.supportedEntryTypes
    : [];

  if (supported.includes('largest-contentful-paint')) {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          snapshot.lcpMs = Math.round(last.startTime);
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      // Unsupported browser observer options
    }
  }

  if (supported.includes('layout-shift')) {
    try {
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { hadRecentInput?: boolean; value?: number };
          if (!shift.hadRecentInput && typeof shift.value === 'number') {
            snapshot.cls = Number((snapshot.cls + shift.value).toFixed(4));
          }
        }
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch {
      // Ignore observer error
    }
  }

  if (supported.includes('event')) {
    try {
      const inpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const duration = Math.round(entry.duration);
          if (snapshot.inpMs === null || duration > snapshot.inpMs) {
            snapshot.inpMs = duration;
          }
        }
      });
      inpObserver.observe({ type: 'event', buffered: true });
    } catch {
      // Ignore observer error
    }
  }

  const flush = () => sendBeaconSnapshot(snapshot);
  window.addEventListener('pagehide', flush, { once: true });

  return snapshot;
}
