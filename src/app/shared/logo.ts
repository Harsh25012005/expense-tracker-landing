import { Component, input } from '@angular/core';

@Component({
  selector: 'et-logo',
  template: `
    <svg viewBox="0 0 46.07 26.63" fill="currentColor" aria-hidden="true">
      <path
        d="M0 23.034A23.034 23.034 0 0 1 28.606.684a3.592 3.592 0 0 1-1.738 6.972A15.849 15.849 0 0 0 7.185 23.034a3.592 3.592 0 0 1-7.185 0Z"
      />
      <path
        d="M38.883 23.034c0-4.108-1.595-8.055-4.448-11.01a3.592 3.592 0 0 1 5.168-4.99 23.034 23.034 0 0 1 6.465 16 3.592 3.592 0 0 1-7.185 0Z"
      />
      <path
        d="M23.034 14.793A10.566 10.566 0 0 1 33.6 25.359c0 .7-.568 1.267-1.268 1.267H13.736c-.7 0-1.268-.567-1.268-1.267a10.566 10.566 0 0 1 10.566-10.566Z"
      />
    </svg>
    @if (name()) {
      <span>Expense Tracker</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.455em;
      font-size: 25.36px;
      line-height: 1.1;
      font-weight: 500;
      letter-spacing: -0.03em;
      white-space: nowrap;
    }
    svg {
      width: 1.817em;
      flex: none;
    }
  `,
})
export class Logo {
  readonly name = input(true);
}
