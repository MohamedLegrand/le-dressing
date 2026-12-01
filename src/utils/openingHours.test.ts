import { getOpeningStatus } from './openingHours';
import type { OpeningHours } from '@/types/store';

const schedule: OpeningHours[] = [
  { label: 'Lundi – Vendredi', days: [1, 2, 3, 4, 5], open: '09:00', close: '19:00' },
  { label: 'Samedi', days: [6], open: '09:00', close: '20:00' },
  { label: 'Dimanche', days: [0] },
];

// 2026-11-16 est un lundi
const at = (date: string) => new Date(`${date}:00`);

describe('getOpeningStatus', () => {
  it('ouvert en journée', () => {
    expect(getOpeningStatus(schedule, at('2026-11-16T10:30'))).toEqual({
      isOpen: true,
      message: 'Ferme à 19h00',
    });
  });
  it('fermé avant l’ouverture', () => {
    expect(getOpeningStatus(schedule, at('2026-11-16T08:00')).message).toBe(
      'Ouvre aujourd’hui à 09h00',
    );
  });
  it('fermé le soir → demain', () => {
    expect(getOpeningStatus(schedule, at('2026-11-16T19:00')).message).toBe('Ouvre demain à 09h00');
  });
  it('samedi soir → lundi (dimanche fermé)', () => {
    expect(getOpeningStatus(schedule, at('2026-11-21T21:00')).message).toBe('Ouvre lundi à 09h00');
  });
});
