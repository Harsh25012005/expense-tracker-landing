import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';
import { Ruler } from '../shared/ruler';

@Component({
  selector: 'et-goals',
  imports: [Reveal, Ruler],
  template: `
    <section class="section">
      <div class="inner">
        <div class="text" etReveal>
          <h2 class="t-title">
            {{
              'Save for something
you can name'
            }}
          </h2>
          <p class="muted">Say what it is, how much and by when. The app works out what to put in each month.</p>
        </div>
        <div class="panel">
          <div class="phone" etReveal>
            <img
              src="images/goal-883.webp"
              srcset="images/goal-442.webp 442w, images/goal-883.webp 883w"
              sizes="(max-width: 767px) 224px, 295px"
              width="883"
              height="1644"
              loading="lazy"
              alt="The Goa trip goal, 45% reached: ₹18,000 saved and ₹22,000 to go by 30 April"
            />
          </div>
        </div>
        <ul>
          @for (goal of goals; track goal.name) {
            <li>
              <p class="t-label">
                <span>{{ goal.name }}</span><span class="muted">₹{{ goal.saved }} of ₹{{ goal.total }}</span>
              </p>
              <et-ruler class="thin" [count]="60" [share]="goal.share" />
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .inner {
      display: grid;
      grid-template: 'panel text' auto 'panel list' 1fr / minmax(0, 600px) minmax(0, 520px);
      gap: 0 100px;
    }
    .text {
      grid-area: text;
      padding-top: 88px;
    }
    .text p {
      max-width: 420px;
      margin-top: 18px;
    }
    .panel {
      grid-area: panel;
      height: 620px;
      padding-top: 72px;
      border-radius: var(--panel);
      background: var(--peach-panel);
      overflow: hidden;
    }
    .phone {
      width: 290px;
      margin-inline: auto;
      transition-duration: 1s;
    }
    :host-context(.js) .phone:not(.in) {
      transform: translateY(80px);
    }
    img {
      width: 101.55%;
      max-width: none;
      height: auto;
      margin-left: -0.775%;
    }
    ul {
      grid-area: list;
      display: grid;
      align-content: start;
      gap: 28px;
      margin-top: 44px;
    }
    li p {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
    }
    @media (max-width: 1240px) {
      .inner {
        gap: 0 56px;
      }
      .text {
        padding-top: 56px;
      }
    }
    @media (max-width: 900px) {
      .inner {
        grid-template: 'text' 'panel' 'list' / minmax(0, 1fr);
      }
      .text {
        padding-top: 0;
      }
      .panel {
        margin-top: 32px;
      }
      ul {
        margin-top: 32px;
      }
    }
    @media (max-width: 767px) {
      .text p {
        margin-top: 12px;
      }
      .panel {
        height: 420px;
        padding-top: 36px;
      }
      .phone {
        width: 220px;
      }
      ul {
        --tall: 22px;
        gap: 24px;
      }
      li .muted {
        font-size: 14.5px;
        font-weight: 400;
      }
    }
  `,
})
export class Goals {
  protected readonly goals = [
    { name: 'Goa trip', saved: '18,000', total: '40,000', share: 0.45 },
    { name: 'New phone', saved: '9,000', total: '30,000', share: 0.3 },
    { name: 'Emergency fund', saved: '45,000', total: '90,000', share: 0.5 },
  ];
}
