import test from 'node:test';
import assert from 'node:assert/strict';
import { seams } from '../src/lib/seams.mjs';

test('first seam and utterance length for the 116-frame example', () => {
  const { length, rows, missing } = seams();
  assert.deepEqual(rows.map(r => r.end), [4, 29, 54, 79, 104, 116]);
  assert.equal(rows[0].stop, 7125);
  assert.equal(rows[1].start, 7680);
  assert.equal(length, 219390);
  assert.equal(missing, 2775);
});

test('all chunk sizes preserve every sample after repair with overlap', () => {
  for (let size = 1; size <= 112; ++size) {
    const old = seams(size);
    assert.equal(old.missing, 555 * (old.rows.length - 1));
    const { rows, length } = seams(size, true);
    assert.ok(rows.every(r => r.gap === 0 && r.start < r.stop));
    assert.equal(length, 222165);
    assert.equal(rows.at(-1).stop, 222165);
  }
});

test('the missing interval cannot be recovered without history', () => {
  assert.equal(seams(25, true, 0).missing, 2775);
});
