// Positions in an idealized decoder. No audio, model or device is involved.
export function seams(chunk = 25, repair = false, history = 25) {
  if (!Number.isInteger(chunk) || chunk < 1 || chunk > 112) throw new RangeError('chunk');
  const up = 1920, trim = 555, frames = 116;
  const rows = [];
  let length = 0;
  for (let sent = 0; sent < frames;) {
    const end = sent === 0 ? 4 : Math.min(frames, sent + chunk);
    const overlap = Math.min(sent, history);
    const left = sent - overlap;
    const actual = (end - left) * up - trim;
    const skip = Math.max(0, overlap * up - (repair ? trim : 0));
    const start = left * up + skip;
    const stop = left * up + actual;
    const prev = rows.at(-1)?.stop ?? 0;
    rows.push({ end, start, stop, gap: start - prev });
    length += stop - start;
    sent = end;
  }
  return { rows, length, missing: frames * up - trim - length };
}
