import type { OpeningHours } from '@/types/store';

const DAY_NAMES = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** "09:00" → "09h00" */
export const formatHour = (hhmm: string) => hhmm.replace(':', 'h');

export interface OpeningStatus {
  isOpen: boolean;
  /** ex. « Ferme à 19h00 », « Ouvre demain à 09h00 » */
  message: string;
}

function hoursFor(day: number, schedule: OpeningHours[]) {
  const entry = schedule.find((h) => h.days.includes(day));
  return entry?.open && entry.close ? { open: entry.open, close: entry.close } : null;
}

/** Indique si la boutique est ouverte à l'instant `now`, et quand elle ferme / rouvre */
export function getOpeningStatus(schedule: OpeningHours[], now: Date): OpeningStatus {
  const today = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const todayHours = hoursFor(today, schedule);

  if (todayHours) {
    if (minutes >= toMinutes(todayHours.open) && minutes < toMinutes(todayHours.close)) {
      return { isOpen: true, message: `Ferme à ${formatHour(todayHours.close)}` };
    }
    if (minutes < toMinutes(todayHours.open)) {
      return { isOpen: false, message: `Ouvre aujourd’hui à ${formatHour(todayHours.open)}` };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const day = (today + offset) % 7;
    const next = hoursFor(day, schedule);
    if (next) {
      const when = offset === 1 ? 'demain' : DAY_NAMES[day];
      return { isOpen: false, message: `Ouvre ${when} à ${formatHour(next.open)}` };
    }
  }
  return { isOpen: false, message: 'Fermé' };
}

/** Le créneau qui correspond au jour `day` (pour le mettre en avant) */
export const isTodayEntry = (entry: OpeningHours, day: number) => entry.days.includes(day);
