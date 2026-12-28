import { Component } from '@angular/core';
import { Nav } from '../layout/nav';
import { Bills } from './bills';
import { Budgets } from './budgets';
import { Goals } from './goals';
import { Hero } from './hero';
import { LastCall } from './last-call';
import { OneNumber } from './one-number';
import { Privacy } from './privacy';
import { Questions } from './questions';
import { ThreeWays } from './three-ways';
import { Widgets } from './widgets';

@Component({
  selector: 'et-home',
  imports: [Bills, Budgets, Goals, Hero, LastCall, Nav, OneNumber, Privacy, Questions, ThreeWays, Widgets],
  template: `
    <a class="skip t-label" href="#main" (click)="skip($event, main)">Skip to content</a>
    <et-nav />
    <main #main id="main" tabindex="-1">
      <et-hero />
      <et-one-number id="month" />
      <et-three-ways id="add" />
      <et-budgets id="budgets" />
      <et-bills id="bills" />
      <et-goals id="goals" />
      <et-widgets id="widgets" />
      <et-privacy id="privacy" />
      <et-questions id="questions" />
    </main>
    <et-last-call />
  `,
  styles: `
    main {
      outline: none;
    }
    main > *,
    et-last-call {
      display: block;
    }
    .skip {
      position: fixed;
      z-index: 20;
      top: 8px;
      left: 50%;
      transform: translate(-50%, -200%);
      padding: 12px 20px;
      border-radius: 999px;
      background: #fff;
      color: var(--night);
    }
    .skip:focus {
      transform: translate(-50%, 0);
    }
  `,
})
export class HomePage {
  protected skip(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
