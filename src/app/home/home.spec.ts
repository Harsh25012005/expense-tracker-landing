import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { menu } from '../core/links';
import { litMarks, spokes } from '../shared/marks';
import { budgetsAfter } from './budget-move';
import { HomePage } from './home';

class NoObserver {
  observe() {}
  disconnect() {}
}
(globalThis as Record<string, unknown>)['IntersectionObserver'] ??= NoObserver;
globalThis.matchMedia ??= (() => ({ matches: true, addEventListener() {}, removeEventListener() {} })) as unknown as typeof matchMedia;

describe('marks', () => {
  it('lights the right number of ticks', () => {
    expect(litMarks(60, 0.45)).toBe(27);
    expect(litMarks(25, 1.096)).toBe(25);
    expect(litMarks(25, -1)).toBe(0);
  });
  it('draws a half circle from left to right', () => {
    const lines = spokes(25, 70, 88);
    expect(lines).toHaveLength(25);
    expect(lines[0].x2).toBe(-88);
    expect(lines[24].x2).toBe(88);
    expect(lines[12].y2).toBe(-88);
  });
});

describe('moving money between budgets', () => {
  it('starts with Shopping ₹480 over', () => {
    expect(budgetsAfter(0).map((b) => b.left)).toEqual([6800, -480]);
  });
  it('puts both on track and keeps the total', () => {
    expect(budgetsAfter(480).map((b) => b.left)).toEqual([6320, 0]);
  });
});

describe('landing page', () => {
  async function page() {
    await TestBed.configureTestingModule({ imports: [HomePage], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('has one main heading and a section for every menu link', async () => {
    const { root } = await page();
    expect(root.querySelectorAll('h1')).toHaveLength(1);
    for (const item of menu) expect(root.querySelector('#' + item.id), item.label).not.toBeNull();
  });

  it('moves ₹480 and moves it back', async () => {
    const { fixture, root } = await page();
    const button = root.querySelector<HTMLButtonElement>('.move button')!;
    const over = () => root.querySelectorAll('.budget.over').length;
    expect(over()).toBe(1);
    button.click();
    await fixture.whenStable();
    expect(over()).toBe(0);
    button.click();
    await fixture.whenStable();
    expect(over()).toBe(1);
  });

  it('opens one answer at a time', async () => {
    const { fixture, root } = await page();
    const questions = [...root.querySelectorAll<HTMLButtonElement>('et-questions button')];
    const open = () => questions.map((q) => q.getAttribute('aria-expanded'));
    expect(open()[0]).toBe('true');
    questions[2].click();
    await fixture.whenStable();
    expect(open()).toEqual(['false', 'false', 'true', 'false', 'false']);
  });
});
