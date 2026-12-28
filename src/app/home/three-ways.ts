import { Component } from '@angular/core';
import { Reveal } from '../core/reveal';

@Component({
  selector: 'et-three-ways',
  imports: [Reveal],
  template: `
    <section class="section">
      <div class="inner window">
        <h2 class="t-title" etReveal>
          Three ways to<br class="to-phone" />
          add an expense
        </h2>
        <ul>
          @for (way of ways; track way.name) {
            <li>
              <div etReveal [style.--wait]="$index * 90 + 'ms'">
                <h3 class="t-sub">{{ way.name }}</h3>
                <p>{{ way.text }}</p>
              </div>
              <div class="crop">
                <div etReveal class="phone" [style.--wait]="$index * 120 + 'ms'">
                  <img
                    [src]="'images/' + way.image + '-804.webp'"
                    [srcset]="'images/' + way.image + '-402.webp 402w, images/' + way.image + '-804.webp 804w'"
                    sizes="268px"
                    width="804"
                    height="1290"
                    loading="lazy"
                    [alt]="way.alt"
                  />
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .window {
      padding: 60px 28px 0 64px;
      border-radius: var(--panel);
      background: var(--pale);
      color: var(--night);
      overflow: hidden;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 300px));
      grid-template-rows: auto auto;
      justify-content: space-between;
      gap: 45px 32px;
      margin-top: 44px;
    }
    li {
      display: grid;
      grid-row: span 2;
      grid-template-rows: subgrid;
    }
    p {
      margin-top: 6px;
      opacity: 0.72;
    }
    .crop {
      height: 434px;
      padding-top: 4px;
      margin-top: -4px;
      overflow: hidden;
    }
    .phone {
      width: 100%;
      max-width: 264px;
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
      transition: transform 0.6s var(--ease);
    }
    @media (hover: hover) {
      li:hover img {
        transform: translateY(-8px);
      }
      .crop {
        padding-top: 12px;
        margin-top: -12px;
        height: 442px;
      }
    }
    @media (max-width: 1100px) {
      .window {
        padding: 48px 40px 0;
      }
      .crop {
        height: auto;
        aspect-ratio: 1 / 1.5;
      }
    }
    @media (max-width: 767px) {
      .window {
        padding: 36px 20px 0;
      }
      ul {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: none;
        gap: 36px;
        margin-top: 36px;
      }
      li {
        grid-row: auto;
        grid-template-rows: auto auto;
        gap: 20px;
      }
      p {
        margin-top: 4px;
        max-width: 300px;
      }
      .crop {
        height: 300px;
        aspect-ratio: auto;
        padding-top: 4px;
        margin-top: 0;
      }
      .phone {
        width: 226px;
        margin-inline: auto;
      }
    }
  `,
})
export class ThreeWays {
  protected readonly ways = [
    {
      name: 'Type it',
      text: 'An amount and a category. That is all it needs.',
      image: 'type',
      alt: 'Typing ₹64 on the number keys, with Food picked',
    },
    {
      name: 'Share a screenshot',
      text: 'From any payment app. The details fill themselves in.',
      image: 'share',
      alt: 'A new expense of ₹640 at Cafe Coffee Day, filled in from a screenshot',
    },
    {
      name: 'Scan a paper bill',
      text: 'Every item is read. You check it and save.',
      image: 'scan',
      alt: 'Check the bill: ₹1,260 for 5 grocery items, each with its price',
    },
  ];
}
