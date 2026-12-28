import { Component, computed, signal } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Gauge } from '../shared/gauge';
import { Badge, Icon } from '../shared/icon';
import { budgetsAfter } from './budget-move';

@Component({
  selector: 'et-budgets',
  imports: [Badge, CountUp, Gauge, Icon, Reveal],
  template: `
    <section class="section">
      <div class="inner">
        <div class="text" etReveal>
          <h2 class="t-title">
            {{
              'Over budget?
Move some over'
            }}
          </h2>
          <p class="muted">Shopping went ₹480 over. Groceries still has room. Move the ₹480 and every budget is back on track.</p>
        </div>
        <div class="board" etReveal style="--wait: 100ms">
          @for (budget of budgets(); track budget.icon) {
            <div class="budget" [class.over]="budget.left < 0">
              <div class="dial">
                <et-gauge [share]="budget.share" />
                <et-badge [name]="budget.icon" />
              </div>
              <h3>{{ budget.name }}</h3>
              <p class="spent"><et-count [value]="budget.spent" before="₹" /></p>
              <p class="left"><et-count [value]="budget.size" before="₹" [after]="budget.left < 0 ? ' over' : ' left'" /></p>
            </div>
          }
          <div class="move" [class.moved]="moved()">
            <button
              type="button"
              [attr.aria-label]="moved() ? 'Move the ₹480 back to Groceries' : 'Move ₹480 from Groceries to Shopping'"
              (click)="toggle()"
            >
              <et-icon name="next" />
            </button>
            <span class="t-sub">{{ moved() ? 'Undo' : '₹480' }}</span>
            @if (flying()) {
              <span class="chip t-label" [class.back]="!moved()" aria-hidden="true" (animationend)="flying.set(false)">₹480</span>
            }
          </div>
          <p class="sr-only" aria-live="polite">{{ news() }}</p>
        </div>
      </div>
    </section>
  `,
  styleUrl: './budgets.css',
})
export class Budgets {
  protected readonly moved = signal(false);
  protected readonly flying = signal(false);
  protected readonly news = signal('');
  protected readonly budgets = computed(() => budgetsAfter(this.moved() ? 480 : 0));

  protected toggle(): void {
    this.moved.update((moved) => !moved);
    this.flying.set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.news.set(
      this.moved()
        ? 'Moved. Groceries has ₹6,320 left and Shopping is back on track.'
        : 'Moved back. Groceries has ₹6,800 left and Shopping is ₹480 over.',
    );
  }
}
