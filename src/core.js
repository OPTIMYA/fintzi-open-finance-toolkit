import { parseCsv } from './csv.js';

function money(cents) {
  const magnitude = (cents < 0n ? -cents : cents).toString().padStart(3, '0');
  return (cents < 0n ? '-' : '') + magnitude.slice(0, -2) + '.' + magnitude.slice(-2);
}

export function transform(input) {
  const [header, ...rows] = parseCsv(input);
  if (JSON.stringify(header) !== '["date","description","amount","currency"]' || rows.length === 0) {
    throw new Error('Expected date,description,amount,currency and at least one transaction');
  }
  const totals = new Map();
  const transactions = rows.map(([date, description, amount, currency], index) => {
    const parsedDate = new Date(date);
    if (rows[index].length !== 4 || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        Number.isNaN(parsedDate.valueOf()) || parsedDate.toISOString().slice(0, 10) !== date ||
        !description.trim() || !/^-?\d+(?:\.\d{1,2})?$/.test(amount) || !/^[A-Z]{3}$/.test(currency)) {
      throw new Error('Invalid transaction at record ' + (index + 2));
    }
    const [whole, fraction = ''] = amount.replace(/^-/, '').split('.');
    const cents = BigInt(whole + fraction.padEnd(2, '0')) * (amount.startsWith('-') ? -1n : 1n);
    const total = totals.get(currency) ?? { income: 0n, expenses: 0n };
    if (cents < 0n) total.expenses -= cents;
    else total.income += cents;
    totals.set(currency, total);
    return { date, description: description.trim(), amount: money(cents), currency };
  });
  const summary = Object.fromEntries([...totals].map(([currency, { income, expenses }]) =>
    [currency, { income: money(income), expenses: money(expenses), net: money(income - expenses) }]));
  return JSON.stringify({ transactions, summary }, null, 2) + '\n';
}
