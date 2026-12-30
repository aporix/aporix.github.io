import test from 'node:test';
import assert from 'node:assert/strict';
import { replay } from '../src/lib/replay.mjs';

for (const oldFirst of [false, true]) {
  test('revision guard, old finishes first = ' + oldFirst, () => {
    const trace = replay(oldFirst, true);
    assert.equal(trace[3].current, 'A2');
    assert.ok(trace[3].live.includes('A1'));
    assert.ok(trace[5].forecast);
    assert.ok(trace.every(row => !row.alarms.includes('07:00')));
    assert.deepEqual(trace.at(-1).alarms, ['08:00']);
    assert.deepEqual(trace.at(-1).live, []);
  });

  test('negative control, old finishes first = ' + oldFirst, () => {
    const end = replay(oldFirst, false).at(-1);
    assert.deepEqual(end.alarms, oldFirst ? ['07:00', '08:00'] : ['08:00', '07:00']);
  });
}
