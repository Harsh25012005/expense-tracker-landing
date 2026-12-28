import { Params } from '@angular/router';

/** The page's own menu. Each id is a section on the landing page. */
export const menu = [
  { label: 'Add', id: 'add' },
  { label: 'Budgets', id: 'budgets' },
  { label: 'Bills', id: 'bills' },
  { label: 'Widgets', id: 'widgets' },
  { label: 'Privacy', id: 'privacy' },
];

export const author = { name: 'harshvaghela.xyz', url: 'https://www.harshvaghela.xyz' };

const query: Params = {
  'node-id': '124-22569',
  'page-id': '61:19',
  'starting-point-node-id': '124:22569',
  scaling: 'contain',
  'content-scaling': 'fixed',
  'hide-ui': '1',
  footer: 'false',
  'viewport-controls': 'false',
  theme: 'dark',
  'embed-host': 'harshvaghela',
};

/** The public Figma prototype. As an embed it opens without a Figma account. */
export const prototype = 'https://embed.figma.com/proto/At7uPmQJUmnwfWUun7OFoY/Expense-Tracker?' + new URLSearchParams(query);
