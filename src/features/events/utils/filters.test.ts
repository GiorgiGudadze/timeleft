import { describe, expect, it } from '@jest/globals';

import { makeEvent, makeZone } from '../testing/factory';
import type { KnownEventStatus } from '../types';

import { applyFilters, extractCities, extractTypes } from './filters';

const paris1 = makeEvent({
  id: 'p1',
  type: 'Coffee',
  status: 'upcoming',
  date: '2025-12-01T10:00:00Z',
  zone: makeZone('11th', 1, 'Paris'),
});
const paris2 = makeEvent({
  id: 'p2',
  type: 'Dinner',
  status: 'live',
  date: '2025-12-05T10:00:00Z',
  zone: makeZone('Marais', 1, 'Paris'),
});
const bangkok = makeEvent({
  id: 'b1',
  type: 'Drink',
  status: 'past',
  date: '2025-11-01T10:00:00Z',
  zone: makeZone('Onnut', 3, 'Bangkok', 'Thailand'),
});
const all = [paris1, paris2, bangkok];

const base = {
  search: '',
  cityId: null as number | null,
  typeName: null as string | null,
  statuses: [] as KnownEventStatus[],
  sort: 'soonest' as const,
};

describe('applyFilters', () => {
  it('returns everything (soonest sort: past last) with no filters', () => {
    expect(applyFilters(all, base).map((e) => e.id)).toEqual(['p1', 'p2', 'b1']);
  });

  it('filters by city', () => {
    expect(
      applyFilters(all, { ...base, cityId: 1 })
        .map((e) => e.id)
        .sort(),
    ).toEqual(['p1', 'p2']);
    expect(applyFilters(all, { ...base, cityId: 3 }).map((e) => e.id)).toEqual(['b1']);
  });

  it('filters by status', () => {
    expect(applyFilters(all, { ...base, statuses: ['past'] }).map((e) => e.id)).toEqual(['b1']);
    expect(
      applyFilters(all, { ...base, statuses: ['upcoming', 'live'] })
        .map((e) => e.id)
        .sort(),
    ).toEqual(['p1', 'p2']);
  });

  it('filters by search text', () => {
    expect(applyFilters(all, { ...base, search: 'thailand' }).map((e) => e.id)).toEqual(['b1']);
  });

  it('filters by type (case-insensitive)', () => {
    expect(applyFilters(all, { ...base, typeName: 'Dinner' }).map((e) => e.id)).toEqual(['p2']);
    expect(applyFilters(all, { ...base, typeName: 'drink' }).map((e) => e.id)).toEqual(['b1']);
  });

  it('combines city + type + status + search + sort', () => {
    expect(applyFilters(all, { ...base, cityId: 1, statuses: ['live'] }).map((e) => e.id)).toEqual([
      'p2',
    ]);
    expect(applyFilters(all, { ...base, cityId: 1, typeName: 'Coffee' }).map((e) => e.id)).toEqual([
      'p1',
    ]);
    expect(applyFilters(all, { ...base, cityId: 1, sort: 'latest' }).map((e) => e.id)).toEqual([
      'p2',
      'p1',
    ]);
  });

  it('returns empty when nothing matches', () => {
    expect(applyFilters(all, { ...base, search: 'tokyo' })).toHaveLength(0);
  });
});

describe('extractCities', () => {
  it('returns unique cities, alphabetized, with country', () => {
    expect(extractCities(all)).toEqual([
      { id: 3, name: 'Bangkok', country: 'Thailand' },
      { id: 1, name: 'Paris', country: 'France' },
    ]);
  });

  it('returns an empty list for no events', () => {
    expect(extractCities([])).toEqual([]);
  });
});

describe('extractTypes', () => {
  it('returns unique types, alphabetized', () => {
    expect(extractTypes(all)).toEqual(['Coffee', 'Dinner', 'Drink']);
  });

  it('dedupes case-insensitively, keeping first-seen casing', () => {
    const dupes = [makeEvent({ type: 'Coffee' }), makeEvent({ type: 'coffee' })];
    expect(extractTypes(dupes)).toEqual(['Coffee']);
  });
});
