export type TaskStatus = "pending" | "in_progress" | "done" | "skipped";

export interface RoadmapTask {
  id: string;
  title: string;
  detail?: string;
}

export interface RoadmapSection {
  id: string;
  title: string;
  tasks: RoadmapTask[];
}

export interface RoadmapSemester {
  id: string;
  globalIndex: number;
  label: string;
  docPeriodStartYear: number;
  docPeriodLabel: string;
  prerequisite?: string;
  sections: RoadmapSection[];
}

export interface RoadmapYearBlock {
  yearIndex: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  semesters: RoadmapSemester[];
}

export interface CrossCuttingBlock {
  id: string;
  title: string;
  sections: RoadmapSection[];
}

export type ProgressMap = Record<string, TaskStatus>;
