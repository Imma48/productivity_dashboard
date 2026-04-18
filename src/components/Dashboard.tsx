import React, { useState } from "react";
import { useDashboardStore } from "../store/dashboardStore";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { TaskWidget } from "./Widget/TaskWidget";
import { NotesWidget } from "./Widget/NotesWidget";
import { TimerWidget } from "./Widget/TimerWidget";
import { SettingsPanel } from "./SettingsPanel";

export const Dashboard: React.FC = () => {
  const { layout, removeWidget, toggleTheme, addWidget } = useDashboardStore();
  const [showSettings, setShowSettings] = useState(false);
  useLocalStorage();

  const widgetComponents: Record<string, React.ComponentType> = {
    tasks: TaskWidget,
    notes: NotesWidget,
    timer: TimerWidget,
  };

  return (
    <div
      className={`min-h-screen p-6 transition-colors ${
        layout.theme === "dark"
          ? "bg-gray-900 text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <header
        className={`flex justify-between items-center mb-8 pb-4 border-b ${
          layout.theme === "dark" ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <h1 className="text-3xl font-bold">Productivity Dashboard</h1>
        <button
          onClick={() => setShowSettings(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors font-medium"
          title="Open settings"
        >
          Settings
        </button>
      </header>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsPanel
          onClose={() => setShowSettings(false)}
          onAddWidget={addWidget}
          theme={layout.theme}
          onToggleTheme={toggleTheme}
        />
      )}

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {layout.widgets.map((widget) => {
          const Component = widgetComponents[widget.type];
          return (
            <div
              key={widget.id}
              className={`relative p-4 rounded-lg shadow transition-all duration-200 hover:shadow-lg ${
                layout.theme === "dark"
                  ? "bg-gray-800 border border-gray-700"
                  : "bg-white border border-gray-200"
              }`}
            >
              {/* Close Button */}
              <button
                onClick={() => removeWidget(widget.id)}
                className={`absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full transition-all duration-200 ${
                  layout.theme === "dark"
                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/40 hover:text-red-300"
                    : "bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-700"
                } font-bold text-lg hover:scale-110`}
                title={`Remove ${widget.type} widget`}
                aria-label="Remove widget"
              >
                ✕
              </button>

              {/* Widget Content */}
              {Component && <Component />}
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {layout.widgets.length === 0 && (
        <div
          className={`text-center py-12 rounded-lg border-2 border-dashed ${
            layout.theme === "dark"
              ? "border-gray-700 text-gray-400"
              : "border-gray-300 text-gray-500"
          }`}
        >
          <p className="text-lg mb-4">No widgets added yet</p>
          <button
            onClick={() => setShowSettings(true)}
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors font-medium"
          >
            Add Widgets
          </button>
        </div>
      )}
    </div>
  );
};
