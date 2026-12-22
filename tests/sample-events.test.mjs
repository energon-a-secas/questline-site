import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleBanners, quarterWindow } from '../js/sample-events.js';

const at = (s) => new Date(`${s}T12:00:00`);

test('on every day of a year, only an open window counts down and it has not ended', () => {
  for (let i = 0; i < 366; i++) {
    const today = new Date(2026, 11, 1 + i, 23, 0);
    for (const b of sampleBanners(today)) {
      assert.match(b.kicker, /^Sample/);
      if (b.deadline) assert.ok(new Date(`${b.deadline}T23:59:59`) >= today, `${b.id} ended before ${today}`);
      assert.equal(/Open now/.test(b.kicker), Boolean(b.deadline), b.id);
    }
  }
});

test('the reported day, 22 December, is inside the Q1 planning window', () => {
  const w = quarterWindow([-1, 15], [0, 15], at('2026-12-22'));
  assert.deepEqual([w.live, w.quarter, w.start, w.end], [true, 'Q1', '2026-12-15', '2027-01-15']);
});

test('a window still to come says when it opens', () => {
  const planning = sampleBanners(at('2026-11-02'))[0];
  assert.equal(planning.kicker, 'Sample event · Opens Dec 15');
  assert.equal(planning.deadline, undefined);
});
