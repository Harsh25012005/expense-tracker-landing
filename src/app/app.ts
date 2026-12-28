import { ViewportScroller } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'et-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  constructor() {
    // Leaves room for the fixed top bar when a link jumps to a part of the page
    inject(ViewportScroller).setOffset(() => [0, innerWidth < 768 ? 96 : 116]);
    afterNextRender(() => ((window as { expenseReady?: boolean }).expenseReady = true));
  }
}
