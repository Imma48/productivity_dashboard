import React from "react";
import type { WidgetType } from "../types/widget";

interface SettingsPanelProps {
  onClose: () => void;
  onAddWidget: (type: WidgetType) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  onClose,
  onAddWidget,
  theme,
  onToggleTheme,
}) => {
  const availableWidgets: WidgetType[] = [
    "tasks",
    "notes",
    "timer",
    "quickLinks",
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div
          className={`rounded-lg shadow-2xl max-w-sm w-full p-6 ${
            theme === "dark"
              ? "bg-gray-800 text-white"
              : "bg-white text-gray-900"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Settings</h2>
            <button
              onClick={onClose}
              className={`text-2xl font-bold hover:opacity-70 transition-opacity ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              ✕
            </button>
          </div>

          {/* Theme Section */}
          <div
            className={`mb-6 pb-6 border-b ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
          >
            <h3 className="font-semibold mb-3 text-lg">Theme</h3>
            <button
              onClick={() => {
                onToggleTheme();
              }}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors font-medium"
            >
              {theme === "light" ? " Dark Mode" : " Light Mode"}
            </button>
          </div>

          {/* Add Widget Section */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-lg">Add Widget</h3>
            <div className="grid grid-cols-2 gap-2">
              {availableWidgets.map((widget) => (
                <button
                  key={widget}
                  onClick={() => {
                    onAddWidget(widget);
                    onClose();
                  }}
                  className="px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors font-medium whitespace-nowrap"
                  title={`Add ${widget} widget`}
                >
                  + {widget.charAt(0).toUpperCase() + widget.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className={`w-full px-4 py-2 rounded font-medium transition-colors ${
              theme === "dark"
                ? "bg-gray-700 hover:bg-gray-600 text-white"
                : "bg-gray-300 hover:bg-gray-400 text-gray-900"
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
};
