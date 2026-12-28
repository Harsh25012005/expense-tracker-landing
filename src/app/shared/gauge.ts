import { Component, computed, input, signal } from '@angular/core';
import { onSeen } from '../core/reveal';
import { litMarks, spokes } from './marks';

/** A half circle of thin lines. The bright ones show how much is used. */
@Component({
  selector: 'et-gauge',
  template: `
    <svg [attr.viewBox]="box()" aria-hidden="true" stroke-linecap="round">
      @for (line of lines(); track $index) {
        <line
          [attr.x1]="line.x1"
          [attr.y1]="line.y1"
          [attr.x2]="line.x2"
          [attr.y2]="line.y2"
          [attr.stroke-width]="width()"
          [class.on]="$index < lit()"
          [style.--i]="$index"
        />
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      width: 100%;
      overflow: visible;
    }
    line {
      stroke: rgb(255 255 255 / 0.35);
      transition:
        stroke 0.45s ease calc(var(--i) * var(--step)),
        opacity 0.5s ease calc(var(--i) * var(--step));
    }
    line.on {
      stroke: var(--on, #fff);
    }
    :host-context(.js):host(:not(.in)) line {
      stroke: rgb(255 255 255 / 0.35);
      opacity: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      :host-context(.js):host(:not(.in)) line {
        opacity: 1;
      }
    }
  `,
  host: { '[class.in]': 'seen()', '[style.--step]': 'step()' },
})
export class Gauge {
  readonly share = input.required<number>();
  readonly count = input(25);
  readonly inner = input(70.1);
  readonly outer = input(88.1);
  readonly width = input(3.96);

  protected readonly seen = signal(false);
  protected readonly step = computed(() => Math.round(900 / this.count()) + 'ms');
  protected readonly lines = computed(() => spokes(this.count(), this.inner(), this.outer()));
  protected readonly lit = computed(() => litMarks(this.count(), this.share()));
  protected readonly box = computed(() => {
    const edge = this.outer() + this.width() / 2;
    return `${-edge} ${-edge} ${edge * 2} ${edge + this.width() / 2}`;
  });
  constructor() {
    onSeen(() => this.seen.set(true));
  }
}
