/** How many of `count` marks are lit for a share between 0 and 1. */
export const litMarks = (count: number, share: number) => Math.round(count * Math.min(1, Math.max(0, share)));

export interface Spoke {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Lines of a half circle, from the left end round to the right end. */
export function spokes(count: number, inner: number, outer: number): Spoke[] {
  const round = (n: number) => Math.round(n * 100) / 100;
  return Array.from({ length: count }, (_, i) => {
    const angle = Math.PI * (1 - i / (count - 1));
    const [x, y] = [Math.cos(angle), -Math.sin(angle)];
    return { x1: round(x * inner), y1: round(y * inner), x2: round(x * outer), y2: round(y * outer) };
  });
}
