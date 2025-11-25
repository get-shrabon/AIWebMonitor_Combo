import React, { useState } from "react";
import { Plus } from "lucide-react";
import type { SectionComponent } from "../types/component.js";

interface ComponentPanelProps {
  sections: SectionComponent[];
  onAddSection: (section: SectionComponent) => void;
}

const ComponentPanel: React.FC<ComponentPanelProps> = ({
  sections,
  onAddSection,
}) => {
  const [filter, setFilter] = useState<string>("all");

  // Group sections by type
  const sectionTypes = Array.from(new Set(sections.map((s) => s.type)));

  const filteredSections =
    filter === "all"
      ? sections
      : sections.filter((s) => s.type === filter);

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Section Library
        </h2>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-sm rounded-md transition ${
              filter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All
          </button>
          {sectionTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1.5 text-sm rounded-md transition capitalize ${
                filter === type
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Sections List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {filteredSections.map((section) => (
            <div
              key={section.id}
              className="group border-2 border-gray-200 rounded-lg p-4 hover:border-indigo-400 hover:shadow-md transition cursor-pointer bg-white"
            >
              {/* Section Preview/Icon */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-md h-24 mb-3 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/50 to-purple-100/50"></div>
                <div className="relative text-3xl">
                  {section.type === "navigation" && "🧭"}
                  {section.type === "hero" && "🎯"}
                  {section.type === "features" && "⚡"}
                  {section.type === "about" && "📖"}
                  {section.type === "services" && "🛠️"}
                  {section.type === "testimonials" && "💬"}
                  {section.type === "cta" && "🚀"}
                  {section.type === "contact" && "📧"}
                  {section.type === "footer" && "🔻"}
                </div>
              </div>

              {/* Section Info */}
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {section.name}
                </h3>
                <p className="text-xs text-gray-600">{section.description}</p>
              </div>

              {/* Add Button */}
              <button
                onClick={() => onAddSection(section)}
                className="w-full flex items-center justify-center px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition opacity-0 group-hover:opacity-100"
              >
                <Plus size={16} className="mr-1" />
                Add Section
              </button>
            </div>
          ))}
        </div>

        {filteredSections.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>No sections found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComponentPanel;
