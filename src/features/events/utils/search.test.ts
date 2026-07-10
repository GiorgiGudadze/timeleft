import { describe, expect, it } from '@jest/globals';

import { makeEvent, makeZone } from '../testing/factory';

import { searchEvents } from './search';

const paris = makeEvent({ id: 'a', type: 'Coffee', zone: makeZone('11th', 1, 'Paris') });
const zurich = makeEvent({
  id: 'b',
  type: 'Dinner',
  zone: makeZone('Altstadt', 2, 'Zürich', 'Switzerland'),
});
const bangkok = makeEvent({
  id: 'c',
  type: 'Drink',
  zone: makeZone('Onnut', 3, 'Bangkok', 'Thailand'),
});
const all = [paris, zurich, bangkok];

describe('searchEvents', () => {
  it('returns all events for an empty query', () => {
    expect(searchEvents(all, '')).toHaveLength(3);
    expect(searchEvents(all, '   ')).toHaveLength(3);
  });

  it('matches by type, case-insensitively', () => {
    expect(searchEvents(all, 'coffee').map((e) => e.id)).toEqual(['a']);
    expect(searchEvents(all, 'DRINK').map((e) => e.id)).toEqual(['c']);
  });

  it('matches by city accent-insensitively', () => {
    expect(searchEvents(all, 'zurich').map((e) => e.id)).toEqual(['b']);
  });

  it('matches by country and zone', () => {
    expect(searchEvents(all, 'thailand').map((e) => e.id)).toEqual(['c']);
    expect(searchEvents(all, '11th').map((e) => e.id)).toEqual(['a']);
  });

  it('requires all tokens to match (AND semantics)', () => {
    expect(searchEvents(all, 'coffee paris').map((e) => e.id)).toEqual(['a']);
    expect(searchEvents(all, 'coffee bangkok')).toHaveLength(0);
  });
});
