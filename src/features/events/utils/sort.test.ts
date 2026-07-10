import { describe, expect, it } from '@jest/globals';

import { makeEvent } from '../testing/factory';

import { sortEvents } from './sort';

describe('sortEvents', () => {
  it('soonest: upcoming/live first (ascending), past events last', () => {
    const events = [
      makeEvent({ id: 'past-old', status: 'past', date: '2025-01-01T00:00:00Z' }),
      makeEvent({ id: 'up-late', status: 'upcoming', date: '2025-12-31T00:00:00Z' }),
      makeEvent({ id: 'up-soon', status: 'upcoming', date: '2025-12-01T00:00:00Z' }),
      makeEvent({ id: 'past-recent', status: 'past', date: '2025-06-01T00:00:00Z' }),
      makeEvent({ id: 'live', status: 'live', date: '2025-12-15T00:00:00Z' }),
    ];
    expect(sortEvents(events, 'soonest').map((e) => e.id)).toEqual([
      'up-soon',
      'live',
      'up-late',
      'past-recent', // most-recent past before older past
      'past-old',
    ]);
  });

  it('latest: strictly newest date first', () => {
    const events = [
      makeEvent({ id: 'a', date: '2025-01-01T00:00:00Z' }),
      makeEvent({ id: 'b', date: '2025-12-01T00:00:00Z' }),
      makeEvent({ id: 'c', date: '2025-06-01T00:00:00Z' }),
    ];
    expect(sortEvents(events, 'latest').map((e) => e.id)).toEqual(['b', 'c', 'a']);
  });

  it('availability: most spots left first', () => {
    const events = [
      makeEvent({ id: 'few', booked: 38, capacity: 40 }),
      makeEvent({ id: 'many', booked: 5, capacity: 40 }),
      makeEvent({ id: 'some', booked: 20, capacity: 40 }),
    ];
    expect(sortEvents(events, 'availability').map((e) => e.id)).toEqual(['many', 'some', 'few']);
  });

  it('fullness: highest fill ratio first', () => {
    const events = [
      makeEvent({ id: 'half', booked: 20, capacity: 40 }),
      makeEvent({ id: 'full', booked: 40, capacity: 40 }),
      makeEvent({ id: 'low', booked: 4, capacity: 40 }),
    ];
    expect(sortEvents(events, 'fullness').map((e) => e.id)).toEqual(['full', 'half', 'low']);
  });

  it('does not mutate the input array', () => {
    const events = [
      makeEvent({ id: 'a', date: '2025-12-01T00:00:00Z' }),
      makeEvent({ id: 'b', date: '2025-01-01T00:00:00Z' }),
    ];
    const before = events.map((e) => e.id);
    sortEvents(events, 'latest');
    expect(events.map((e) => e.id)).toEqual(before);
  });
});
