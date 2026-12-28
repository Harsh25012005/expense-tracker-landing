import { Component, computed, input, signal } from '@angular/core';
import { onSeen } from '../core/reveal';
import { litMarks } from './marks';

/** A row of thin ticks. The bright ones show how much is used, and light up one by one. */
@Component({
  selector: 'et-ruler',
  template: `
    @for (tick of ticks(); track $index) {
      <i [class.on]="tick" [style.--i]="$index"></i>
    }
  `,
  styles: `
    :host {
      display: flex;
      justify-content: space-between;
      height: var(--tall, 24px);
    }
    i {
      flex: none;
      width: var(--tick, 3px);
      height: 100%;
      border-radius: 2px;
      background: var(--off, var(--tick-off));
      transform-origin: 50% 100%;
      transition:
        transform 0.7s var(--ease) calc(var(--i) * var(--step)),
        background-color 0.4s ease calc(var(--i) * var(--step) + 0.25s);
    }
    i.on {
      background: #fff;
    }
    :host-context(.js):host(:not(.in)) i {
      transform: scaleY(0.25);
      background: var(--off, var(--tick-off));
    }
    /* Fewer ticks where there is less room, so they never touch */
    @media (max-width: 767px) {
      :host(.thin-more) i:nth-child(5n),
      :host(.thin-more) i:nth-child(5n + 2),
      :host(.thin-more) i:nth-child(5n + 4),
      :host(.thin) i:nth-child(6n) {
        display: none;
      }
    }
    @media (min-width: 768px) and (max-width: 1100px) {
      :host(.thin-more) i:nth-child(3n) {
        display: none;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host-context(.js):host(:not(.in)) i {
        transform: none;
      }
    }
  `,
  host: { 'aria-hidden': 'true', '[class.in]': 'seen()', '[style.--step]': 'step()' },
})
export class Ruler {
  readonly count = input.required<number>();
  readonly share = input.required<number>();
  protected readonly seen = signal(false);
  protected readonly step = computed(() => Math.round(1100 / this.count()) + 'ms');
  protected readonly ticks = computed(() => {
    const lit = litMarks(this.count(), this.share());
    return Array.from({ length: this.count() }, (_, i) => i < lit);
  });
  constructor() {
    onSeen(() => this.seen.set(true));
  }
}
