import { Component, computed, input } from '@angular/core';

/** Line icons from the design: the size of their own grid, then the path. */
const icons = {
  food: [28.62, 'M9.54 8.35c0-1.79 1.19-1.79 1.19-3.58M15.5 8.35c0-1.79 1.2-1.79 1.2-3.58M3.58 13.12h21.46a10.73 10.73 0 0 1-21.46 0Z'],
  groceries: [
    28.62,
    'M9.54 11.93 13.12 4.77M19.08 11.93 15.5 4.77M11.93 16.1v2.98M16.7 16.1v2.98M4.77 11.93h19.08l-1.91 10.73H6.68L4.77 11.93Z',
  ],
  transport: [
    28.62,
    'M5.96 13.12h16.7M9.54 16.7h1.19M17.89 16.7h1.19M9.54 23.85l1.79-3.58M19.08 23.85l-1.79-3.58M8.35 4.77h11.92a2.39 2.39 0 0 1 2.39 2.39v9.54a3.58 3.58 0 0 1-3.58 3.57H9.54a3.58 3.58 0 0 1-3.58-3.57V7.16a2.39 2.39 0 0 1 2.39-2.39Z',
  ],
  shopping: [28.62, 'M10.73 9.54V8.35a3.58 3.58 0 0 1 7.16 0v1.19M7.16 9.54h14.31l1.19 14.31H5.96L7.16 9.54Z'],
  plus: [26.33, 'M13.17 5.49v15.36M5.49 13.17h15.36'],
  travel: [20.92, 'M2.61 11.33 18.3 4.36l-5.23 13.94-2.61-6.1-7.85-.87Z'],
  bills: [19.13, 'M10.36 2.39 3.99 11.16h4.78l-.8 5.58 6.38-8.77H9.57l.79-5.58Z'],
  home: [19.13, 'M3.19 8.77 9.57 3.19l6.37 5.58v6.37a.8.8 0 0 1-.8.8h-3.18v-4.78H7.17v4.78H3.99a.8.8 0 0 1-.8-.8V8.77Z'],
  music: [19.13, 'M11.16 4.78v9.57M3.19 4.78h12.75v3.19a1.6 1.6 0 0 0 0 3.19v3.19H3.19v-3.19a1.6 1.6 0 0 0 0-3.19V4.78Z'],
  phone: [
    30,
    'M13.75 22.5h2.5M10 3.75h10c.69 0 1.25.56 1.25 1.25v20c0 .69-.56 1.25-1.25 1.25H10c-.69 0-1.25-.56-1.25-1.25V5c0-.69.56-1.25 1.25-1.25Z',
  ],
  download: [30, 'M15 5v13.75M9.38 13.75 15 19.38l5.63-5.63M6.25 25h17.5'],
  trash: [30, 'M6.25 8.75h17.5M11.25 8.75V5h7.5v3.75M8.75 8.75 10 25h10l1.25-16.25M12.5 13.75V20M17.5 13.75V20'],
  bank: [30, 'M7.5 12.5v8.75M12.5 12.5v8.75M17.5 12.5v8.75M22.5 12.5v8.75M5 25h20M5 12.5 15 5l10 7.5H5Z'],
  next: [24, 'm10 6 6 6-6 6'],
  close: [24, 'M6 6l12 12M18 6 6 18'],
  check: [24, 'm5 12.5 4.5 4.5L19 7.5'],
} as const satisfies Record<string, readonly [number, string]>;

export type IconName = keyof typeof icons;

@Component({
  selector: 'et-icon',
  template: `
    <svg [attr.viewBox]="box()" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path [attr.d]="path()" [attr.stroke-width]="stroke()" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      flex: none;
      width: var(--icon, 24px);
      height: var(--icon, 24px);
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly box = computed(() => `0 0 ${icons[this.name()][0]} ${icons[this.name()][0]}`);
  protected readonly path = computed(() => icons[this.name()][1]);
  protected readonly stroke = computed(() => (icons[this.name()][0] * 1.7) / 24);
}

/** A round category mark. Set its size with --size. */
@Component({
  selector: 'et-badge',
  imports: [Icon],
  template: `<et-icon [name]="name()" />`,
  styles: `
    :host {
      display: grid;
      place-items: center;
      flex: none;
      width: var(--size, 40px);
      height: var(--size, 40px);
      border-radius: 50%;
      color: var(--night);
      --icon: calc(var(--size, 40px) * 0.48);
    }
    :host(.plus) {
      background: var(--button);
      box-shadow: 0 6px 20px rgb(5 8 21 / 0.35);
      --icon: calc(var(--size) * 0.44);
    }
  `,
  host: { '[style.background]': 'fill()', '[class.plus]': "name() === 'plus'" },
})
export class Badge {
  readonly name = input.required<IconName>();
  protected readonly fill = computed(() => (this.name() === 'plus' ? null : `var(--${this.name()})`));
}
