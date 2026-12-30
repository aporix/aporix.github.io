// A single serialized event queue. Each worker holds one resource until done.
export function replay(oldFirst, checkRevision) {
  const ready = new Set();
  const live = new Set();
  const alarms = [];
  let current;
  let forecast = false;
  const trace = [];

  function step(event, task) {
    if (event === 'start') {
      live.add(task);
      if (task !== 'W1') current = task;
    } else if (event === 'confirm') {
      if (task === current) ready.add(task);
    } else if (live.delete(task)) {
      if (task === 'W1') forecast = true;
      else if (ready.has(task) && (!checkRevision || task === current))
        alarms.push(task === 'A1' ? '07:00' : '08:00');
    }
    trace.push({ event, task, current, live: [...live], forecast, alarms: [...alarms] });
  }

  step('start', 'W1');
  step('start', 'A1');
  step('confirm', 'A1');
  step('start', 'A2');
  step('confirm', 'A2');
  step('finish', 'W1');
  for (const task of oldFirst ? ['A1', 'A2'] : ['A2', 'A1']) step('finish', task);
  return trace;
}
