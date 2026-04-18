import type { WidgetConfig, DashboardLayout } from "./widget";

export interface DashboardState {
  layout: DashboardLayout;
  setLayout: (layout: DashboardLayout) => void;
  addWidget: (widgetType: WidgetConfig["type"]) => void;
  removeWidget: (widgetId: string) => void;
  reorderWidgets: (newOrder: WidgetConfig[]) => void;
  toggleTheme: () => void;
}
