export interface Budget {
  name: string;
  icon: 'groceries' | 'shopping';
  spent: number;
  /** What is left. Below zero means over budget. */
  left: number;
  /** The amount to show, without its sign. */
  size: number;
  share: number;
}

/** The two budgets once `moved` rupees went from Groceries to Shopping. */
export function budgetsAfter(moved: number): Budget[] {
  const make = (name: string, icon: Budget['icon'], spent: number, limit: number): Budget => {
    const left = limit - spent;
    return { name, icon, spent, left, size: Math.abs(left), share: spent / limit };
  };
  return [make('Groceries', 'groceries', 4200, 11000 - moved), make('Shopping', 'shopping', 5480, 5000 + moved)];
}
