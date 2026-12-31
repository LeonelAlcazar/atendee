import { parseAmount } from './tool-numbers';

export type BalanceInput = {
  fixed: string;
  variable: string;
  price: string;
  goal: string;
  days: string;
};

type Sales = {
  units: number;
  revenue: number;
  profit: number;
  daily?: { units: number; revenue: number };
};

export type Balance = {
  fixed: number;
  variable: number;
  price: number;
  contribution: number;
  goal: number;
  days?: number;
  breakEven: Sales;
  target?: Sales;
};
type Issue = { field: keyof BalanceInput; error: string };

const cents = (value: number) => BigInt(Math.round(value * 100));
const pesos = (value: bigint) => Number(value) / 100;
const ceil = (n: bigint, d: bigint) => (n + d - 1n) / d;

export function calculateBreakEven(input: BalanceInput): Balance | Issue {
  const fixed = parseAmount(input.fixed);
  if (fixed === null) return { field: 'fixed', error: 'Ingresá los costos fijos del mes. Si no tenés, escribí 0.' };
  const variable = parseAmount(input.variable);
  if (variable === null) return { field: 'variable', error: 'Ingresá el costo variable por unidad. Si no tenés, escribí 0.' };
  const price = parseAmount(input.price);
  if (!price) return { field: 'price', error: 'Ingresá un precio de venta mayor que cero.' };
  if (price <= variable) {
    return { field: 'price', error: 'El precio debe superar el costo variable para que cada venta ayude a cubrir los costos fijos.' };
  }
  const goal = input.goal.trim() ? parseAmount(input.goal) : 0;
  if (goal === null) return { field: 'goal', error: 'Ingresá una ganancia de cero o más, o dejá el campo vacío.' };
  const dayText = input.days.trim();
  if (dayText && (!/^\d{1,2}$/.test(dayText) || Number(dayText) < 1 || Number(dayText) > 31)) {
    return { field: 'days', error: 'Usá un número entero de 1 a 31 días o dejá el campo vacío.' };
  }
  const days = dayText ? Number(dayText) : undefined;

  // Round up whole units before computing revenue. Rounding a fractional
  // daily rate back into the monthly target would overstate the minimum.
  const monthly = cents(fixed);
  const unitPrice = cents(price);
  const contribution = unitPrice - cents(variable);
  function sales(extra: bigint): Sales | null {
    const units = ceil(monthly + extra, contribution);
    const revenue = units * unitPrice;
    if (revenue > 99_999_999_999_999n) return null;
    const perDay = days ? ceil(units, BigInt(days)) : undefined;
    return {
      units: Number(units),
      revenue: pesos(revenue),
      profit: pesos(units * contribution - monthly),
      daily: perDay === undefined ? undefined : { units: Number(perDay), revenue: pesos(perDay * unitPrice) },
    };
  }

  const breakEven = sales(0n);
  if (!breakEven) return { field: 'fixed', error: 'La facturación calculada supera el límite. Revisá los costos y el precio.' };
  const target = goal ? sales(cents(goal)) : undefined;
  if (target === null) return { field: 'goal', error: 'La facturación para esa meta supera el límite. Revisá la ganancia deseada.' };
  return { fixed, variable, price, contribution: pesos(contribution), goal, days, breakEven, target };
}
