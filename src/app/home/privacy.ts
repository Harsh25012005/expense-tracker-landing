import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { Icon, IconName } from '../shared/icon';

@Component({
  selector: 'et-privacy',
  imports: [Icon, Reveal],
  template: `
    <section class="section">
      <div class="inner">
        <h2 class="t-hero" etReveal>
          {{
            'No ads. No loan offers.
We never sell your data.'
          }}
        </h2>
        <ul>
          @for (promise of promises; track promise.icon) {
            <li etReveal [style.--wait]="$index * 80 + 'ms'">
              <et-icon [name]="promise.icon" />
              <div>
                <h3 class="t-sub">{{ promise.name }}</h3>
                <p class="muted" [class.from-tablet]="promise.short">{{ promise.text }}</p>
                @if (promise.short) {
                  <p class="muted to-phone">{{ promise.short }}</p>
                }
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 290px));
      gap: 40px;
      margin-top: 72px;
    }
    et-icon {
      --icon: 30px;
      margin-bottom: 8px;
    }
    p {
      max-width: 260px;
      margin-top: 8px;
    }
    @media (max-width: 1100px) {
      ul {
        grid-template-columns: repeat(2, minmax(0, 290px));
        gap: 48px 56px;
      }
    }
    @media (max-width: 767px) {
      h2 {
        font-size: min(32px, 8.4vw);
        line-height: 1.14;
        letter-spacing: -0.025em;
      }
      ul {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
        margin-top: 32px;
      }
      li {
        display: flex;
        gap: 16px;
      }
      et-icon {
        --icon: 26px;
        margin: 0;
      }
      h3 {
        font-size: 16px;
        line-height: 22px;
      }
      p {
        margin-top: 2px;
      }
    }
  `,
})
export class Privacy {
  protected readonly promises: { icon: IconName; name: string; text: string; short?: string }[] = [
    { icon: 'phone', name: 'Stays on your phone', text: 'Backup only if you ask.' },
    { icon: 'download', name: 'Export any time', text: 'Free, as a spreadsheet or a PDF.' },
    { icon: 'trash', name: 'Delete everything', text: 'Phone, backup and account, in one place.', short: 'Phone, backup and account.' },
    { icon: 'bank', name: 'Not your bank login', text: 'We never ask for it.' },
  ];
}
