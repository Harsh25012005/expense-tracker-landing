import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Ruler } from '../shared/ruler';

@Component({
  selector: 'et-one-number',
  imports: [CountUp, Reveal, Ruler],
  template: `
    <section class="section">
      <div class="inner">
        <div class="head" etReveal>
          <h2 class="t-title">
            {{
              'Your month becomes
one number a day'
            }}
          </h2>
          <p class="muted">Tell it what you can spend in a month. It takes away what you spent and shares the rest over the days left.</p>
        </div>
        <div class="ruler">
          <et-ruler class="thin-more" [count]="128" [share]="0.632" />
          <p class="t-label">
            <span>63% <span class="from-tablet">of the budget </span>used</span><span class="muted">25 December</span>
          </p>
        </div>
        <div class="sum">
          @for (part of sum; track part.label; let first = $first) {
            @if (!first) {
              <span class="sign t-number muted" aria-hidden="true">{{ part.sign }}</span>
            }
            <div etReveal [style.--wait]="$index * 90 + 'ms'">
              <p class="muted">{{ part.label }}</p>
              <p class="t-number">
                <span class="own" aria-hidden="true">{{ part.sign }} </span><et-count [value]="part.value" [before]="part.unit" />
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    section {
      padding-top: var(--space);
    }
    .ruler {
      margin: 64px 0;
      --tall: 56px;
    }
    .ruler p {
      display: flex;
      justify-content: space-between;
      margin-top: 16px;
    }
    .sum {
      display: flex;
      justify-content: space-between;
    }
    .sum > div {
      display: flex;
      flex-direction: column-reverse;
      justify-content: flex-end;
      gap: 4px;
    }
    .own {
      display: none;
    }
    @media (max-width: 960px) {
      .sign {
        display: none;
      }
      .sum {
        display: grid;
        justify-content: stretch;
        gap: 14px;
      }
      .sum > div {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
      .own {
        display: inline;
      }
    }
    @media (max-width: 767px) {
      .ruler {
        margin: 32px 0;
        --tall: 44px;
      }
      .ruler p {
        margin-top: 12px;
      }
    }
  `,
})
export class OneNumber {
  protected readonly sum = [
    { sign: '', value: 45000, unit: '₹', label: 'Your month' },
    { sign: '−', value: 28460, unit: '₹', label: 'Spent so far' },
    { sign: '÷', value: 6, unit: '', label: 'Days left' },
    { sign: '=', value: 2756, unit: '₹', label: 'To spend each day' },
  ];
}
