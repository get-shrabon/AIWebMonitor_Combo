import React from "react";
import { Trash2, ChevronUp, ChevronDown } from "lucide-react";
import type { PageSection } from "../types/layout.js";
import type { SectionComponent } from "../types/component.js";

interface CanvasProps {
  pageSections: PageSection[];
  sections: SectionComponent[];
  selectedSectionId?: string;
  onSelectSection: (sectionId: string) => void;
  onDeleteSection: (sectionId: string) => void;
  onMoveSectionUp: (sectionId: string) => void;
  onMoveSectionDown: (sectionId: string) => void;
}

const Canvas: React.FC<CanvasProps> = ({
  pageSections,
  sections,
  selectedSectionId,
  onSelectSection,
  onDeleteSection,
  onMoveSectionUp,
  onMoveSectionDown,
}) => {
  // Sort sections by order
  const sortedSections = [...pageSections].sort((a, b) => a.order - b.order);

  // Render a section preview
  const renderSectionPreview = (pageSection: PageSection) => {
    const component = sections.find((c) => c.id === pageSection.componentId);
    if (!component) return null;

    // Replace template variables with actual prop values
    let html = component.templates.tailwind;
    Object.entries(pageSection.props).forEach(([key, value]) => {
      html = html.replace(new RegExp(`{{${key}}}`, "g"), value || "");
    });

    return (
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        className="pointer-events-none"
      />
    );
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Canvas Container - This represents the actual landing page */}
        <div className="bg-white shadow-2xl rounded-lg overflow-hidden min-h-screen">
          {sortedSections.length === 0 ? (
            // Empty State
            <div className="flex items-center justify-center h-96 text-center px-4">
              <div>
                <div className="text-6xl mb-4">🎨</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Start Building Your Landing Page
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Select sections from the library on the left to add them to
                  your page. Click on any section to customize its content.
                </p>
              </div>
            </div>
          ) : (
            // Render sections
            sortedSections.map((pageSection, index) => {
              const isSelected = pageSection.id === selectedSectionId;
              const component = sections.find(
                (c) => c.id === pageSection.componentId
              );

              return (
                <div
                  key={pageSection.id}
                  className={`relative group ${
                    isSelected ? "ring-4 ring-indigo-500 ring-inset" : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSection(pageSection.id);
                  }}
                >
                  {/* Section Controls Overlay */}
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center space-x-2 bg-white rounded-lg shadow-lg p-2">
                      {/* Section Type Label */}
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded">
                        {component?.name || "Unknown"}
                      </span>

                      {/* Move Up */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveSectionUp(pageSection.id);
                        }}
                        disabled={index === 0}
                        className={`p-2 rounded hover:bg-gray-100 transition ${
                          index === 0
                            ? "opacity-30 cursor-not-allowed"
                            : "text-gray-700"
                        }`}
                        title="Move Up"
                      >
                        <ChevronUp size={18} />
                      </button>

                      {/* Move Down */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveSectionDown(pageSection.id);
                        }}
                        disabled={index === sortedSections.length - 1}
                        className={`p-2 rounded hover:bg-gray-100 transition ${
                          index === sortedSections.length - 1
                            ? "opacity-30 cursor-not-allowed"
                            : "text-gray-700"
                        }`}
                        title="Move Down"
                      >
                        <ChevronDown size={18} />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSection(pageSection.id);
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                        title="Delete Section"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute top-4 left-4 z-10 bg-indigo-600 text-white px-3 py-1 rounded-md text-sm font-medium shadow-lg">
                      Selected
                    </div>
                  )}

                  {/* Render the actual section */}
                  {renderSectionPreview(pageSection)}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Canvas;
