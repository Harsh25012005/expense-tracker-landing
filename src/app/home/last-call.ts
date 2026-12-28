import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { author } from '../core/links';
import { Reveal } from '../core/reveal';
import { Dusk } from '../shared/dusk';
import { Logo } from '../shared/logo';

@Component({
  selector: 'et-last-call',
  imports: [Dusk, Logo, Reveal, RouterLink],
  template: `
    <div class="dusk">
      <et-dusk />
      <section aria-labelledby="start">
        <img etReveal src="favicon.svg" width="104" height="104" alt="" />
        <h2 class="t-hero" id="start" etReveal>
          Start with<br class="to-phone" />
          one number
        </h2>
        <p class="soft" etReveal>Set your month and see what today can hold.</p>
        <div class="actions" etReveal>
          <a class="btn main" routerLink="/app">Try the app</a>
          <a class="btn" routerLink="/" fragment="month"
            ><span class="from-tablet">See how it works</span><span class="to-phone">How it works</span></a
          >
        </div>
      </section>
      <footer>
        <et-logo />
        <p class="t-small">A design concept by Harsh Vaghela. All amounts are examples.</p>
        <a class="t-label" [href]="author.url">{{ author.name }}</a>
      </footer>
    </div>
  `,
  styles: `
    .dusk {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 760px;
      padding: 111px var(--side) 29px;
      border-radius: var(--band) var(--band) 0 0;
    }
    section {
      display: grid;
      justify-items: center;
      gap: 24px;
      text-align: center;
    }
    h2 {
      white-space: normal;
    }
    .actions {
      justify-content: center;
      margin-top: 4px;
    }
    footer {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 24px;
      width: 100%;
      max-width: 1280px;
      margin: 96px auto 0;
      color: var(--night);
    }
    footer et-logo {
      font-size: 23.5px;
    }
    footer a {
      justify-self: end;
      padding-block: 9px;
      text-underline-offset: 4px;
    }
    footer :focus-visible {
      outline-color: var(--night);
      box-shadow: none;
    }
    @media (hover: hover) {
      footer a:hover {
        text-decoration: underline;
      }
    }
    @media (max-width: 900px) {
      footer {
        grid-template-columns: 1fr auto;
        gap: 10px 24px;
      }
      footer p {
        grid-row: 2;
        grid-column: 1 / -1;
      }
    }
    @media (max-width: 767px) {
      .dusk {
        min-height: 720px;
        margin-top: var(--space);
        padding: 84px 20px 21px;
      }
      section {
        gap: 18px;
      }
      section > p {
        max-width: 300px;
      }
      img {
        width: 88px;
        height: 88px;
      }
      footer {
        grid-template-columns: 1fr;
        gap: 6px;
      }
      footer et-logo {
        font-size: 22.4px;
      }
      footer p {
        grid-row: auto;
      }
      footer a {
        justify-self: start;
        padding-block: 4px;
      }
    }
  `,
})
export class LastCall {
  protected readonly author = author;
}
