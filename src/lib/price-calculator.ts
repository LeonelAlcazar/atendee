import { money, parseAmount } from './tool-numbers';

export type PriceInputs = {
  mode: 'price' | 'margin';
  cost: string;
  margin: string;
  price: string;
  commission: string;
};

export type PriceResult = {
  cost: number;
  price: number;
  commission: number;
  fee: number;
  profit: number;
  margin: number;
  markup: number;
};

type PriceError = { field: Exclude<keyof PriceInputs, 'mode'>; error: string };

// Work in cents and hundredths of a percentage point. At the input limit,
// multiplying cents by 10,000 already exceeds Number.MAX_SAFE_INTEGER.
const whole = 10_000n;
const hundredths = (value: number) => BigInt(Math.round(value * 100));
const asDecimal = (value: bigint) => Number(value) / 100;

function roundRatio(numerator: bigint, denominator: bigint) {
  const half = denominator / 2n;
  return (numerator + (numerator < 0n ? -half : half)) / denominator;
}

export function calculatePrice(input: PriceInputs): PriceResult | PriceError {
  const cost = parseAmount(input.cost);
  if (!cost) return { field: 'cost', error: 'Ingresá un costo mayor que cero, con hasta dos decimales.' };

  const commission = input.commission.trim() ? parseAmount(input.commission) : 0;
  if (commission === null || commission > 100) {
    return { field: 'commission', error: 'Ingresá una comisión entre 0 y 100 % o dejá el campo vacío.' };
  }

  const costCents = hundredths(cost);
  const rate = hundredths(commission);
  let priceCents: bigint;
  if (input.mode === 'price') {
    const target = parseAmount(input.margin);
    if (target === null || target >= 100) {
      return { field: 'margin', error: 'Ingresá un margen desde 0 hasta 99,99 %.' };
    }
    const available = whole - rate - hundredths(target);
    if (available <= 0n) {
      return { field: 'commission', error: 'El margen y la comisión tienen que sumar menos de 100 %.' };
    }
    priceCents = roundRatio(costCents * whole, available);
    if (priceCents > 99_999_999_999_999n) {
      return { field: 'cost', error: `El precio calculado supera el máximo de ${money(999_999_999_999.99)}.` };
    }
  } else {
    const price = parseAmount(input.price);
    if (!price) return { field: 'price', error: 'Ingresá un precio mayor que cero, con hasta dos decimales.' };
    priceCents = hundredths(price);
  }

  // The fee is charged on the rounded sale price. Both modes therefore
  // report the same profit and effective margin for the same ticket.
  const fee = roundRatio(priceCents * rate, whole);
  const profit = priceCents - costCents - fee;
  return {
    cost,
    price: asDecimal(priceCents),
    commission,
    fee: asDecimal(fee),
    profit: asDecimal(profit),
    margin: asDecimal(roundRatio(profit * whole, priceCents)),
    markup: asDecimal(roundRatio((priceCents - costCents) * whole, costCents)),
  };
}
