import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dusk } from '../shared/dusk';
import { Logo } from '../shared/logo';

@Component({
  selector: 'et-not-found',
  imports: [Dusk, Logo, RouterLink],
  template: `
    <main class="dusk">
      <et-dusk />
      <a routerLink="/" aria-label="Expense Tracker, home"><et-logo /></a>
      <div>
        <h1 class="t-hero">
          {{
            'Nothing was
spent here'
          }}
        </h1>
        <p class="soft">This page does not exist.</p>
        <a class="btn main" routerLink="/">Back to the start</a>
      </div>
    </main>
  `,
  styles: `
    main {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
      padding: 38px var(--side);
    }
    div {
      margin-block: auto;
    }
    p {
      margin: 20px 0 32px;
    }
  `,
})
export class NotFoundPage {}
