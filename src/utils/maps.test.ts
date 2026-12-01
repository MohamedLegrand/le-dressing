import { distanceMeters, formatDistance } from './maps';

describe('distanceMeters', () => {
  it('Carrefour Awaé → Dovv Awae ≈ 280 m', () => {
    const d = distanceMeters(
      { lat: 3.8304145, lng: 11.551546 },
      { lat: 3.8291988, lng: 11.5533367 },
    );
    expect(d).toBeGreaterThan(200);
    expect(d).toBeLessThan(300);
  });
});

describe('formatDistance', () => {
  it('mètres et kilomètres', () => {
    expect(formatDistance(847)).toBe('850 m');
    expect(formatDistance(3420)).toBe('3,4 km');
  });
});
