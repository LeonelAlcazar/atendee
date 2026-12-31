export function readParticipants(text: string) {
  const entries = new Map<string, string>();
  let duplicates = 0;
  let invalidLine = 0;
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    const name = line.trim().replace(/\s+/gu, ' ');
    if (!name) continue;
    // Keep the first spelling for display. Ignore accent marks on vowels,
    // but keep Spanish ñ distinct from n and preserve dots and underscores.
    const key = name.normalize('NFKC').toLowerCase()
      .replace(/[\u200B\uFEFF]/gu, '').replace(/^@+\s*/, '').trim()
      .normalize('NFD').replace(/(?<=[aeiou])[\u0300-\u0302\u0308]+/gu, '').normalize('NFC');
    if (!/[^@\s\p{Cf}]/u.test(key)) {
      if (!invalidLine) invalidLine = index + 1;
    } else if (entries.has(key)) {
      duplicates++;
    } else {
      entries.set(key, name);
    }
  }
  return { names: [...entries.values()], duplicates, invalidLine };
}

type DrawPlan = { ok: true; names: string[]; winners: number; alternates: number };
type DrawIssue = { ok: false; field: 'list' | 'winners' | 'alternates'; error: string };

export function prepareDraw(
  list: ReturnType<typeof readParticipants>,
  winners: string,
  alternates: string,
): DrawPlan | DrawIssue {
  if (list.invalidLine) {
    return { ok: false, field: 'list', error: `Completá el nombre o usuario de la línea ${list.invalidLine}.` };
  }
  if (list.names.length < 2) {
    return { ok: false, field: 'list', error: 'Ingresá al menos dos participantes distintos, uno por línea.' };
  }
  if (!/^\d+$/.test(winners.trim()) || Number(winners) < 1) {
    return { ok: false, field: 'winners', error: 'Elegí al menos un ganador. Usá un número entero.' };
  }
  if (!/^\d*$/.test(alternates.trim())) {
    return { ok: false, field: 'alternates', error: 'Usá un número entero de suplentes o dejá el campo vacío.' };
  }
  if (Number(winners) + Number(alternates) > list.names.length) {
    return {
      ok: false,
      field: Number(winners) > list.names.length ? 'winners' : 'alternates',
      error: `Hay ${list.names.length} participantes únicos. La suma de ganadores y suplentes no puede superar esa cantidad.`,
    };
  }
  return { ok: true, names: list.names, winners: Number(winners), alternates: Number(alternates) };
}

// The remainder is uniform only over a whole number of blocks of size n.
function randomIndex(n: number, sample: Uint32Array<ArrayBuffer>) {
  const limit = Math.floor(2 ** 32 / n) * n;
  do {
    crypto.getRandomValues(sample);
  } while (sample[0] >= limit);
  return sample[0] % n;
}

export function runDraw(plan: DrawPlan) {
  const names = [...plan.names];
  const sample = new Uint32Array(1);
  const count = plan.winners + plan.alternates;
  // Partial Fisher–Yates. Winners and alternates share the same pool.
  for (let i = 0; i < count && i < names.length - 1; i++) {
    const selected = i + randomIndex(names.length - i, sample);
    [names[i], names[selected]] = [names[selected], names[i]];
  }
  const winners = names.slice(0, plan.winners);
  const alternates = names.slice(plan.winners, count);
  const numbered = (group: string[]) => group.map((name, index) => `${index + 1}. ${name}`);
  const text = [
    `Resultado del sorteo · ${names.length} participantes`,
    '',
    winners.length === 1 ? 'Ganador' : 'Ganadores',
    ...numbered(winners),
    ...(alternates.length
      ? ['', alternates.length === 1 ? 'Suplente' : 'Suplentes', ...numbered(alternates)]
      : []),
  ].join('\n');
  return { winners, alternates, text };
}
