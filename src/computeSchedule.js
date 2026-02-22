import dayjs from "dayjs";

export function computeSchedule(events, conditions) {
  const eventMap = Object.fromEntries(events.map(e => [e.id, e]));
  function findLastDueDate(event) {
    let current = event;
    while (current.needsToFinishBefore) {
      const next = eventMap[current.needsToFinishBefore];
      if (!next) break;
      current = next;
    }
    return current.dueDate ? dayjs(current.dueDate) : null;
  }
  const schedule = {};
  events.forEach(e => {
    const lastDueDate = findLastDueDate(e);
    let latestFinish = lastDueDate;
    if (latestFinish) {
      let chain = [];
      let current = e;
      while (current) {
        chain.push(current);
        current = current.needsToFinishBefore ? eventMap[current.needsToFinishBefore] : null;
      }
      let finish = latestFinish;
      for (let i = 0; i < chain.length; i++) {
        const ev = chain[i];
        schedule[ev.id] = {
          ...ev,
          latestFinish: finish,
          latestStart: finish.subtract(ev.duration, "day"),
        };
        finish = schedule[ev.id].latestStart;
      }
    } else {
      schedule[e.id] = {
        ...e,
        latestFinish: null,
        latestStart: null,
      };
    }
  });
  return schedule;
}


