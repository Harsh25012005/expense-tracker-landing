import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dusk } from '../shared/dusk';

@Component({
  selector: 'et-hero',
  imports: [Dusk, RouterLink],
  template: `
    <section class="dusk">
      <et-dusk />
      <div class="inner">
        <div class="text">
          <h1 class="t-hero enter">
            {{
              'Know what you
can spend today'
            }}
          </h1>
          <p class="soft enter" style="--wait: 90ms">One clear number that updates with every payment. No ads and no loan offers.</p>
          <div class="actions enter" style="--wait: 180ms">
            <a class="btn main" routerLink="/app">Try the app</a>
            <a class="btn" routerLink="/" fragment="month"
              ><span class="from-tablet">See how it works</span><span class="to-phone">How it works</span></a
            >
          </div>
        </div>
        <div class="phones">
          <div class="enter" style="--wait: 160ms">
            <img
              src="images/home-914.webp"
              srcset="images/home-457.webp 457w, images/home-914.webp 914w"
              sizes="(max-width: 767px) 268px, 305px"
              width="914"
              height="1887"
              fetchpriority="high"
              alt="The home screen: ₹16,540 left to spend, ₹2,756 a day for the next 6 days, and 63% of the budget used"
            />
          </div>
          <div class="second enter" style="--wait: 280ms">
            <img
              src="images/add-786.webp"
              srcset="images/add-393.webp 393w, images/add-786.webp 786w"
              sizes="262px"
              width="786"
              height="1623"
              alt="Adding an expense of ₹640 for food. The app says it leaves ₹3,760 in Food"
            />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    section {
      padding: 142px var(--side) 84px;
      border-radius: 0 0 var(--band) var(--band);
    }
    .inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 582px);
      gap: 40px;
      align-items: start;
    }
    .text {
      padding-top: 125px;
    }
    p {
      max-width: 420px;
      margin: 22px 0 32px;
    }
    .phones {
      display: grid;
      grid-template-columns: 300fr 258fr;
      gap: 0 4.12%;
      align-items: start;
    }
    /* The pictures are a little wider than the phone, for its side buttons */
    img {
      width: 101.55%;
      max-width: none;
      height: auto;
      margin-left: -0.775%;
      animation: float 9s ease-in-out infinite alternate;
    }
    .second {
      margin-top: 36.4%;
    }
    .second img {
      animation-duration: 7s;
      animation-delay: -3s;
    }
    @keyframes float {
      from {
        transform: translateY(5px);
      }
      to {
        transform: translateY(-5px);
      }
    }
    @media (max-width: 1240px) {
      .inner {
        grid-template-columns: minmax(0, 1fr) minmax(0, 46vw);
      }
      .text {
        padding-top: 9vw;
      }
    }
    @media (max-width: 900px) {
      section {
        padding-top: 150px;
      }
      .inner {
        grid-template-columns: minmax(0, 1fr);
        gap: 56px;
      }
      .text {
        padding-top: 0;
      }
      .phones {
        width: min(100%, 540px);
        margin-inline: auto;
      }
    }
    @media (max-width: 767px) {
      section {
        padding: 108px var(--side) 48px;
      }
      p {
        margin: 16px 0 22px;
      }
      .inner {
        gap: 44px;
      }
      .phones {
        display: block;
        width: 264px;
      }
      .second {
        display: none;
      }
    }
  `,
})
export class Hero {}
