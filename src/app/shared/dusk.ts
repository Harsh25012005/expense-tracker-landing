import { Component, ElementRef, afterNextRender, DestroyRef, inject, signal } from '@angular/core';

/** The dusk sky: a gradient from night to peach, with a dark and a teal glow that drift slowly. */
@Component({
  selector: 'et-dusk',
  template: `<i class="teal"></i><i class="dark"></i>`,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: -1;
      overflow: hidden;
      border-radius: inherit;
      container-type: size;
      background: linear-gradient(#050815, #10233f 30%, #27526a 55%, #7c8c93 76%, #c99a86 90%, #e0a07c);
    }
    :host(.tall) {
      background: linear-gradient(#050815, #10233f 32%, #27526a 66%, #7c8c93 90%, #c99a86 96%, #e0a07c);
    }
    i {
      position: absolute;
      border-radius: 50%;
      filter: blur(13cqh);
      animation: drift 16s ease-in-out infinite alternate;
    }
    .teal {
      left: 60%;
      top: 12%;
      width: 60%;
      height: 45%;
      background: rgb(31 127 150 / 0.5);
    }
    .dark {
      left: -30%;
      top: -15%;
      width: 75%;
      height: 50%;
      background: rgb(3 5 15 / 0.8);
      animation-delay: -6s;
    }
    :host(.still) i {
      animation-play-state: paused;
    }
    @keyframes drift {
      from {
        transform: translate3d(0, 0, 0);
      }
      to {
        transform: translate3d(-9%, 7%, 0) scale(1.06);
      }
    }
    @media (max-width: 767px) {
      .teal {
        width: 80%;
        height: 40%;
      }
      .dark {
        width: 90%;
        height: 45%;
      }
      i {
        filter: blur(76px);
      }
    }
  `,
  host: { 'aria-hidden': 'true', '[class.still]': 'still()' },
})
export class Dusk {
  /** The drift stops while the sky is off the screen. */
  protected readonly still = signal(true);
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const observer = new IntersectionObserver(([entry]) => this.still.set(!entry.isIntersecting));
      observer.observe(host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
