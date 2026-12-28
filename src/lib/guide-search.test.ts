import { expect, it } from 'vitest';
import { guideMatches } from './guide-search';

it('finds guides across topic, title and tags regardless of accents, case or word order', () => {
  const guide = { title: 'Cómo dar turnos por WhatsApp', tags: ['odontología'] };
  for (const query of ['', ' ', '  SALUD   turno', 'turnos, como', 'ODONTOLOGIA', 'odontologia turno']) {
    expect(guideMatches(query, 'Salud', guide)).toBe(true);
  }
  expect(guideMatches('turnos logística', 'Salud', guide)).toBe(false);
});
