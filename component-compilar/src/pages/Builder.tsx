import React, { useState } from "react";
import { Download, Save } from "lucide-react";
import ComponentPanel from "../components/ComponentPanel.js";
import Canvas from "../components/Canvas.js";
import PropertiesPanel from "../components/PropertiesPanel.js";
import ExportDialog from "../components/ExportDialog.js";
import type { SectionComponent } from "../types/component.js";
import type { PageSection } from "../types/layout.js";
import { defaultSections } from "../data/defaultComponents.js";

const Builder: React.FC = () => {
  const [sections, setSections] = useState<SectionComponent[]>(defaultSections);
  const [pageSections, setPageSections] = useState<PageSection[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<string>();
  const [isExportOpen, setIsExportOpen] = useState(false);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Add a section to the page
  const addSection = (component: SectionComponent) => {
    const newSection: PageSection = {
      id: generateId(),
      componentId: component.id,
      props: Object.fromEntries(
        Object.entries(component.props).map(([key, config]) => [
          key,
          config.default,
        ])
      ),
      order: pageSections.length,
    };
    setPageSections([...pageSections, newSection]);
  };

  // Delete a section from the page
  const deleteSection = (sectionId: string) => {
    const newSections = pageSections
      .filter((s) => s.id !== sectionId)
      .map((s, index) => ({ ...s, order: index }));
    setPageSections(newSections);
    if (selectedSectionId === sectionId) {
      setSelectedSectionId(undefined);
    }
  };

  // Move section up/down
  const moveSectionUp = (sectionId: string) => {
    const index = pageSections.findIndex((s) => s.id === sectionId);
    if (index > 0) {
      const newSections = [...pageSections];
      [newSections[index - 1], newSections[index]] = [
        newSections[index],
        newSections[index - 1],
      ];
      // Update order
      newSections.forEach((s, i) => (s.order = i));
      setPageSections(newSections);
    }
  };

  const moveSectionDown = (sectionId: string) => {
    const index = pageSections.findIndex((s) => s.id === sectionId);
    if (index < pageSections.length - 1) {
      const newSections = [...pageSections];
      [newSections[index], newSections[index + 1]] = [
        newSections[index + 1],
        newSections[index],
      ];
      // Update order
      newSections.forEach((s, i) => (s.order = i));
      setPageSections(newSections);
    }
  };

  // Update section props
  const updateSectionProps = (sectionId: string, props: Record<string, any>) => {
    setPageSections(
      pageSections.map((section) =>
        section.id === sectionId ? { ...section, props } : section
      )
    );
  };

  // Get selected section details
  const selectedSection = pageSections.find((s) => s.id === selectedSectionId);
  const selectedComponent = selectedSection
    ? sections.find((c) => c.id === selectedSection.componentId)
    : undefined;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar - Component Library */}
      <ComponentPanel sections={sections} onAddSection={addSection} />

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Toolbar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">
              Landing Page Builder
            </h1>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition">
                <Save size={18} className="mr-2" />
                Save
              </button>
              <button
                onClick={() => setIsExportOpen(true)}
                className="flex items-center px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-md transition"
              >
                <Download size={18} className="mr-2" />
                Export Code
              </button>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <Canvas
          pageSections={pageSections}
          sections={sections}
          selectedSectionId={selectedSectionId}
          onSelectSection={setSelectedSectionId}
          onDeleteSection={deleteSection}
          onMoveSectionUp={moveSectionUp}
          onMoveSectionDown={moveSectionDown}
        />
      </div>

      {/* Right Sidebar - Properties Panel */}
      {selectedSection && selectedComponent && (
        <PropertiesPanel
          section={selectedSection}
          component={selectedComponent}
          onUpdateProps={updateSectionProps}
          onClose={() => setSelectedSectionId(undefined)}
        />
      )}

      {/* Export Dialog */}
      {isExportOpen && (
        <ExportDialog
          pageSections={pageSections}
          sections={sections}
          onClose={() => setIsExportOpen(false)}
        />
      )}
    </div>
  );
};

export default Builder;
