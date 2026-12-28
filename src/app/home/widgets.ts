import { Component, signal } from '@angular/core';
import { Reveal } from '../core/reveal';
import { CountUp } from '../shared/count-up';
import { Dusk } from '../shared/dusk';
import { Gauge } from '../shared/gauge';
import { Badge, Icon } from '../shared/icon';
import { Logo } from '../shared/logo';
import { Ruler } from '../shared/ruler';
import { week, days } from './widget-data';

@Component({
  selector: 'et-widgets',
  imports: [Badge, CountUp, Dusk, Gauge, Icon, Logo, Reveal, Ruler],
  templateUrl: './widgets.html',
  styleUrl: './widgets.css',
})
export class Widgets {
  protected readonly days = days;
  protected readonly week = week;
  protected readonly letters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  protected readonly paid = signal(false);

  protected readonly recent = [
    { icon: 'food', name: 'Lunch with Meera', note: 'Today, UPI', amount: '640' },
    { icon: 'transport', name: 'Metro card top-up', note: 'Today, UPI', amount: '500' },
  ] as const;
  protected readonly coming = [
    { icon: 'bills', name: 'Broadband', note: 'Tomorrow', amount: '799' },
    { icon: 'home', name: 'Rent', note: 'Friday, 1 Jan', amount: '12,000' },
  ] as const;
  protected readonly quick = [
    { icon: 'food', name: 'Food' },
    { icon: 'groceries', name: 'Groceries' },
    { icon: 'transport', name: 'Transport' },
    { icon: 'shopping', name: 'Shopping' },
    { icon: 'plus', name: 'Other' },
  ] as const;
}
