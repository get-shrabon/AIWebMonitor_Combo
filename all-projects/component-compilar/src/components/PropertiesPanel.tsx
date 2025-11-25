import React from "react";
import { X } from "lucide-react";
import type { PageSection } from "../types/layout.js";
import type { SectionComponent } from "../types/component.js";

interface PropertiesPanelProps {
  section: PageSection;
  component: SectionComponent;
  onUpdateProps: (sectionId: string, props: Record<string, any>) => void;
  onClose: () => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  section,
  component,
  onUpdateProps,
  onClose,
}) => {
  const handlePropChange = (key: string, value: any) => {
    onUpdateProps(section.id, {
      ...section.props,
      [key]: value,
    });
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            {component.name}
          </h2>
          <p className="text-sm text-gray-500 capitalize">{component.type} Section</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-md transition"
          title="Close"
        >
          <X size={20} />
        </button>
      </div>

      {/* Properties Form */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {Object.entries(component.props).map(([key, propConfig]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </label>

              {propConfig.enum ? (
                // Dropdown for enum values
                <select
                  value={section.props[key] || propConfig.default}
                  onChange={(e) => handlePropChange(key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  {propConfig.enum.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : propConfig.type === "boolean" ? (
                // Checkbox for boolean
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={section.props[key] ?? propConfig.default}
                    onChange={(e) => handlePropChange(key, e.target.checked)}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <span className="text-sm text-gray-600">Enable</span>
                </label>
              ) : propConfig.type === "number" ? (
                // Number input
                <input
                  type="number"
                  value={section.props[key] ?? propConfig.default}
                  onChange={(e) =>
                    handlePropChange(key, parseFloat(e.target.value))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              ) : (
                // Text input for string (multiline if longer content)
                key.toLowerCase().includes("content") ||
                key.toLowerCase().includes("description") ||
                key.toLowerCase().includes("subtitle") ? (
                  <textarea
                    value={section.props[key] ?? propConfig.default}
                    onChange={(e) => handlePropChange(key, e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  />
                ) : (
                  <input
                    type="text"
                    value={section.props[key] ?? propConfig.default}
                    onChange={(e) => handlePropChange(key, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                )
              )}

              {/* Show default value hint */}
              <p className="text-xs text-gray-500 mt-1">
                Default: {String(propConfig.default)}
              </p>
            </div>
          ))}
        </div>

        {/* Section Info */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            About This Section
          </h3>
          <p className="text-sm text-gray-600">{component.description}</p>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;
