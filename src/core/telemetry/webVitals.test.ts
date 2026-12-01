import { describe, expect, it } from 'vitest';
import { initWebVitals } from './webVitals';

describe('webVitals telemetry', () => {
  it('initializes snapshot safely in environments without native observers', () => {
    const snapshot = initWebVitals();
    expect(snapshot.cls).toBe(0);
    expect(typeof snapshot.navigationRoute).toBe('string');
  });
});
