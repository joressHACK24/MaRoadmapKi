import { ROADMAP_CROSS, ROADMAP_YEARS } from "../data/roadmap";
import type { ProgressMap } from "../types";

function countDone(ids: string[], progress: ProgressMap): { done: number; total: number } {
  let done = 0;
  for (const id of ids) {
    if ((progress[id] ?? "pending") === "done") done++;
  }
  return { done, total: ids.length };
}

export interface SemesterStat {
  id: string;
  label: string;
  yearIndex: number;
  globalIndex: number;
  done: number;
  total: number;
  pct: number;
}

export interface YearStat {
  yearIndex: number;
  title: string;
  done: number;
  total: number;
  pct: number;
}

export interface CrossStat {
  done: number;
  total: number;
  pct: number;
}

export interface StatusBreakdown {
  pending: number;
  inProgress: number;
  done: number;
  skipped: number;
}

export function collectSemesterStats(progress: ProgressMap): SemesterStat[] {
  const out: SemesterStat[] = [];
  for (const y of ROADMAP_YEARS) {
    for (const sem of y.semesters) {
      const ids: string[] = [];
      for (const sec of sem.sections) {
        for (const task of sec.tasks) ids.push(task.id);
      }
      const { done, total } = countDone(ids, progress);
      out.push({
        id: sem.id,
        label: sem.label,
        yearIndex: y.yearIndex,
        globalIndex: sem.globalIndex,
        done,
        total,
        pct: total ? Math.round((done / total) * 1000) / 10 : 0,
      });
    }
  }
  return out;
}

export function collectYearStats(progress: ProgressMap): YearStat[] {
  return ROADMAP_YEARS.map((y) => {
    const ids: string[] = [];
    for (const sem of y.semesters) {
      for (const sec of sem.sections) {
        for (const task of sec.tasks) ids.push(task.id);
      }
    }
    const { done, total } = countDone(ids, progress);
    return {
      yearIndex: y.yearIndex,
      title: y.title,
      done,
      total,
      pct: total ? Math.round((done / total) * 1000) / 10 : 0,
    };
  });
}

export function collectCrossStats(progress: ProgressMap): CrossStat {
  const ids: string[] = [];
  for (const sec of ROADMAP_CROSS.sections) {
    for (const task of sec.tasks) ids.push(task.id);
  }
  const { done, total } = countDone(ids, progress);
  return {
    done,
    total,
    pct: total ? Math.round((done / total) * 1000) / 10 : 0,
  };
}

export function collectStatusBreakdown(progress: ProgressMap): StatusBreakdown {
  const ids = new Set<string>();
  for (const y of ROADMAP_YEARS) {
    for (const sem of y.semesters) {
      for (const sec of sem.sections) {
        for (const task of sec.tasks) ids.add(task.id);
      }
    }
  }
  for (const sec of ROADMAP_CROSS.sections) {
    for (const task of sec.tasks) ids.add(task.id);
  }
  const b: StatusBreakdown = {
    pending: 0,
    inProgress: 0,
    done: 0,
    skipped: 0,
  };
  for (const id of ids) {
    const s = progress[id] ?? "pending";
    if (s === "pending") b.pending++;
    else if (s === "in_progress") b.inProgress++;
    else if (s === "done") b.done++;
    else if (s === "skipped") b.skipped++;
  }
  return b;
}
