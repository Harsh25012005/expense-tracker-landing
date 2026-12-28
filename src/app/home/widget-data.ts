/** How strongly each December day is filled in the spending calendar, from the design. */
const fill = [
  0.22, 0.12, 0.18, 0.22, 0.35, 0.26, 0.13, 0.21, 0.19, 0.12, 0.16, 0.35, 0.2, 0.11, 0.21, 0.13, 0.17, 0.17, 0.26, 0.31, 0.15, 0.14, 0.3,
  0.43,
];
const today = 25;

/** The calendar starts on a Tuesday, so day 1 sits in column 2. */
export const days = Array.from({ length: 31 }, (_, i) => ({
  day: i + 1,
  fill: fill[i] ?? null,
  today: i + 1 === today,
}));

/** Bar heights of this week, out of 115. Days still to come show a dot. */
export const week = [
  { letter: 'M', tall: 20.7 },
  { letter: 'T', tall: 20.7 },
  { letter: 'W', tall: 56.6 },
  { letter: 'T', tall: 115.1 },
  { letter: 'F', tall: 35.1, today: true },
  { letter: 'S', tall: 0 },
  { letter: 'S', tall: 0 },
];
