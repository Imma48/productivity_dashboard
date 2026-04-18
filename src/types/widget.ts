export type WidgetType = "tasks" | "notes" | "timer" | "quickLinks";

export interface WidgetConfig {
  id: string;
  type: WidgetType;
  position: number;
  width: "full" | "half" | "third";
  isVisible: boolean;
}

export interface DashboardLayout {
  widgets: WidgetConfig[];
  theme: "light" | "dark";
  updatedAt: number;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export interface Note {
  id: string;
  content: string;
  createdAt: number;
}

export interface QuickLink {
  id: string;
  title: string;
  url: string;
}
/*
interface WidgetDataMap {
  tasks: Task[];
  notes: Note[];
  quickLinks: QuickLink[];
}
*/
