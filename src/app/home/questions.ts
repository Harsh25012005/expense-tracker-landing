import { Component, signal } from '@angular/core';
import { Reveal } from '../core/reveal';

@Component({
  selector: 'et-questions',
  imports: [Reveal],
  template: `
    <section class="section">
      <div class="inner">
        <h2 class="t-title" etReveal>
          Questions<br class="from-tablet" />
          people ask
        </h2>
        <ul etReveal style="--wait: 80ms">
          @for (item of items; track item.ask; let i = $index) {
            <li [class.open]="open() === i">
              <h3 class="t-sub">
                <button
                  type="button"
                  [id]="'ask-' + i"
                  [attr.aria-expanded]="open() === i"
                  [attr.aria-controls]="'answer-' + i"
                  (click)="toggle(i)"
                >
                  {{ item.ask }}<i aria-hidden="true"></i>
                </button>
              </h3>
              <div class="answer" role="region" [id]="'answer-' + i" [attr.aria-labelledby]="'ask-' + i" [inert]="open() !== i">
                <div>
                  <p class="muted">{{ item.answer }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .inner {
      display: grid;
      grid-template-columns: minmax(240px, 1fr) minmax(0, 760px);
      gap: 40px;
      align-items: start;
    }
    li {
      border-bottom: 1px solid var(--line);
    }
    button {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
      width: 100%;
      padding: 24px 0;
      text-align: left;
    }
    i {
      position: relative;
      flex: none;
      width: 24px;
      height: 24px;
    }
    i::before,
    i::after {
      content: '';
      position: absolute;
      left: 4px;
      top: 11.2px;
      width: 16px;
      height: 1.6px;
      border-radius: 2px;
      background: currentColor;
      transition: transform 0.4s var(--ease);
    }
    i::after {
      transform: rotate(90deg);
    }
    .open i::after {
      transform: rotate(0);
    }
    .answer {
      display: grid;
      grid-template-rows: 0fr;
      visibility: hidden;
      transition:
        grid-template-rows 0.45s var(--ease),
        margin-top 0.45s var(--ease),
        visibility 0s 0.45s;
    }
    .open .answer {
      margin-top: -12px;
      grid-template-rows: 1fr;
      visibility: visible;
      transition-delay: 0s;
    }
    .answer > div {
      overflow: hidden;
    }
    p {
      max-width: 640px;
      padding-bottom: 24px;
    }
    @media (max-width: 1000px) {
      .inner {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
      }
    }
    @media (max-width: 767px) {
      .inner {
        gap: 16px;
      }
      h3 {
        font-size: 16px;
        line-height: 22px;
      }
      button {
        padding: 20px 0;
      }
      i {
        width: 22px;
        height: 22px;
      }
      i::before,
      i::after {
        left: 3px;
        top: 10.2px;
      }
      p {
        max-width: 330px;
        padding-bottom: 20px;
      }
    }
  `,
})
export class Questions {
  protected readonly open = signal(0);

  /** The first answer is from the landing page design, the others from the app's own screens. */
  protected readonly items = [
    {
      ask: 'Can I download it?',
      answer: 'Not yet. This is a design concept with a working prototype. You can open it and try the main screens.',
    },
    {
      ask: 'Do I need an account?',
      answer: 'No. You can use it without one. A free account backs up your expenses, and bills and reminders need it.',
    },
    {
      ask: 'Does it work without internet?',
      answer: 'Yes. Expenses are saved on your phone and back up later. Scanning a paper bill works without internet too.',
    },
    {
      ask: 'Which payment apps can I share from?',
      answer: 'GPay, PhonePe and others. Every payment app works the same: share the payment screen and the details fill themselves in.',
    },
    {
      ask: 'Can I add a payment made abroad?',
      answer: 'Yes. Add it in the other currency, such as US dollars, and the app shows about how much it is in rupees.',
    },
  ];

  protected toggle(index: number): void {
    this.open.update((now) => (now === index ? -1 : index));
  }
}
