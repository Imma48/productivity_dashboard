import { useEffect } from "react";
import { useDashboardStore } from "../store/dashboardStore";
import type { DashboardLayout } from "../types/index";

const STORAGE_KEY = "dashboard-layout";

export const useLocalStorage = () => {
  const { layout, setLayout } = useDashboardStore();

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsedLayout = JSON.parse(saved) as DashboardLayout;
        setLayout(parsedLayout);
      } catch (error) {
        console.error("Failed to parse saved layout:", error);
      }
    }
  }, [setLayout]);

  // Save to localStorage whenever layout changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
  }, [layout]);
};
