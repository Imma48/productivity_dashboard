import { create } from "zustand";
import { v4 as uuid } from "uuid";
import type {
  DashboardState,
  WidgetConfig,
  DashboardLayout,
} from "../types/index";

const defaultLayout: DashboardLayout = {
  widgets: [
    { id: uuid(), type: "tasks", position: 0, width: "full", isVisible: true },
    { id: uuid(), type: "notes", position: 1, width: "half", isVisible: true },
    { id: uuid(), type: "timer", position: 2, width: "half", isVisible: true },
  ],
  theme: "light",
  updatedAt: Date.now(),
};

export const useDashboardStore = create<DashboardState>((set) => ({
  layout: defaultLayout,

  setLayout: (layout) => set({ layout }),

  addWidget: (widgetType) =>
    set((state) => {
      const newWidget: WidgetConfig = {
        id: uuid(),
        type: widgetType,
        position: state.layout.widgets.length,
        width: "full",
        isVisible: true,
      };
      return {
        layout: {
          ...state.layout,
          widgets: [...state.layout.widgets, newWidget],
          updatedAt: Date.now(),
        },
      };
    }),

  removeWidget: (widgetId) =>
    set((state) => ({
      layout: {
        ...state.layout,
        widgets: state.layout.widgets.filter((w) => w.id !== widgetId),
        updatedAt: Date.now(),
      },
    })),

  reorderWidgets: (newOrder) =>
    set((state) => ({
      layout: {
        ...state.layout,
        widgets: newOrder,
        updatedAt: Date.now(),
      },
    })),

  toggleTheme: () =>
    set((state) => ({
      layout: {
        ...state.layout,
        theme: state.layout.theme === "light" ? "dark" : "light",
        updatedAt: Date.now(),
      },
    })),
}));
