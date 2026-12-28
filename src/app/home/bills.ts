import { Component, signal } from '@angular/core';
import { Reveal, onSeen } from '../core/reveal';
import { Badge } from '../shared/icon';

/** Days on the line, from today. */
const days = 18;

@Component({
  selector: 'et-bills',
  imports: [Badge, Reveal],
  template: `
    <section class="section">
      <div class="inner">
        <div class="head" etReveal>
          <h2 class="t-title">
            {{
              'See a bill before
it is due'
            }}
          </h2>
          <p class="muted">
            <span class="from-tablet">Rent, broadband and plans sit on one line. </span>You get a reminder the day before, and a note when a
            price goes up.
          </p>
        </div>
        <div class="line">
          <div class="days" aria-hidden="true">
            @for (due of dueOn; track $index) {
              <i [class.due]="due" [style.--i]="$index"></i>
            }
          </div>
          <ul>
            @for (bill of bills; track bill.name) {
              <li [style.--day]="bill.day / (days - 1)" [style.--i]="bill.day">
                <et-badge [name]="bill.icon" />
                <div>
                  <h3 class="t-label">{{ bill.name }}</h3>
                  <p class="t-small" [class]="bill.note ? 'peach' : 'muted'">
                    {{ bill.when }}{{ bill.note }}
                    @if (bill.note) {
                      <span class="from-tablet"> than before</span>
                    }
                  </p>
                </div>
                <p class="amount t-sub">₹{{ bill.amount }}</p>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .line {
      position: relative;
      height: 210px;
      margin-top: 64px;
    }
    .days {
      position: absolute;
      inset: 50px 19px auto;
      display: flex;
      justify-content: space-between;
      align-items: end;
      height: 34px;
    }
    i {
      width: 2px;
      height: 18px;
      border-radius: 2px;
      background: var(--tick-off);
      transform-origin: 50% 100%;
      transition: transform 0.6s var(--ease) calc(var(--i) * 55ms);
    }
    i.due {
      width: 3px;
      height: 34px;
      background: #fff;
    }
    li {
      position: absolute;
      left: calc(19px + (100% - 38px) * var(--day));
      display: grid;
      width: 152px;
      transition:
        opacity 0.6s ease calc(var(--i) * 55ms + 0.1s),
        transform 0.7s var(--ease) calc(var(--i) * 55ms + 0.1s);
    }
    et-badge {
      margin-left: -19px;
    }
    .amount {
      order: 1;
      margin: 64px 0 2px -3px;
    }
    li > div {
      order: 2;
      margin-left: -3px;
    }
    li p.t-small {
      margin-top: 2px;
    }
    :host-context(.js):host(:not(.in)) i {
      transform: scaleY(0);
    }
    :host-context(.js):host(:not(.in)) li {
      opacity: 0;
      transform: translateY(16px);
    }
    @media (max-width: 960px) {
      .line {
        height: auto;
        margin-top: 32px;
      }
      .days {
        display: none;
      }
      ul {
        display: grid;
        gap: 22px;
      }
      li {
        position: static;
        width: auto;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 14px;
      }
      et-badge {
        margin: 0;
        --size: 42px;
      }
      li > div,
      .amount {
        order: 0;
        margin: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host-context(.js):host(:not(.in)) i,
      :host-context(.js):host(:not(.in)) li {
        opacity: 1;
        transform: none;
      }
    }
  `,
  host: { '[class.in]': 'seen()' },
})
export class Bills {
  protected readonly days = days;
  protected readonly bills = [
    { day: 1, name: 'Broadband', icon: 'bills', amount: '799', when: 'Tomorrow', note: '' },
    { day: 7, name: 'Rent', icon: 'home', amount: '12,000', when: 'Friday, 1 January', note: '' },
    { day: 11, name: 'Music plan', icon: 'music', amount: '119', when: '5 January', note: ', ₹20 more' },
    { day: 15, name: 'Phone plan', icon: 'bills', amount: '299', when: '9 January', note: '' },
  ] as const;
  protected readonly dueOn = Array.from({ length: days }, (_, day) => this.bills.some((bill) => bill.day === day));
  protected readonly seen = signal(false);
  constructor() {
    onSeen(() => this.seen.set(true), 0.35);
  }
}
