import React, { useState } from "react";
import { X, Download, Copy, Check } from "lucide-react";
import type { PageSection } from "../types/layout.js";
import type { SectionComponent } from "../types/component.js";

interface ExportDialogProps {
  pageSections: PageSection[];
  sections: SectionComponent[];
  onClose: () => void;
}

const ExportDialog: React.FC<ExportDialogProps> = ({
  pageSections,
  sections,
  onClose,
}) => {
  const [format, setFormat] = useState<"html" | "react" | "vue">("html");
  const [copied, setCopied] = useState(false);

  // Generate code based on format
  const generateCode = () => {
    const sortedSections = [...pageSections].sort((a, b) => a.order - b.order);

    if (format === "html") {
      const sectionsHTML = sortedSections
        .map((pageSection) => {
          const component = sections.find(
            (c) => c.id === pageSection.componentId
          );
          if (!component) return "";

          let html = component.templates.tailwind;
          Object.entries(pageSection.props).forEach(([key, value]) => {
            html = html.replace(new RegExp(`{{${key}}}`, "g"), value || "");
          });
          return html;
        })
        .join("\n\n");

      return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Landing Page</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
${sectionsHTML}
</body>
</html>`;
    } else if (format === "react") {
      const sectionsJSX = sortedSections
        .map((pageSection) => {
          const component = sections.find(
            (c) => c.id === pageSection.componentId
          );
          if (!component) return "";

          let jsx = component.templates.react;
          // Replace props references
          Object.entries(pageSection.props).forEach(([key, value]) => {
            jsx = jsx.replace(new RegExp(`{props\\.${key}}`, "g"), value || "");
            jsx = jsx.replace(new RegExp(`{{${key}}}`, "g"), value || "");
          });
          return jsx;
        })
        .join("\n\n      ");

      return `import React from 'react';

export default function LandingPage() {
  return (
    <>
      ${sectionsJSX}
    </>
  );
}`;
    } else if (format === "vue") {
      const sectionsTemplate = sortedSections
        .map((pageSection) => {
          const component = sections.find(
            (c) => c.id === pageSection.componentId
          );
          if (!component) return "";

          let template = component.templates.vue;
          Object.entries(pageSection.props).forEach(([key, value]) => {
            template = template.replace(
              new RegExp(`{{ ${key} }}`, "g"),
              value || ""
            );
            template = template.replace(
              new RegExp(`{{${key}}}`, "g"),
              value || ""
            );
          });
          return template;
        })
        .join("\n\n    ");

      return `<template>
  <div>
    ${sectionsTemplate}
  </div>
</template>

<script>
export default {
  name: 'LandingPage'
}
</script>`;
    }

    return "";
  };

  const code = generateCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `landing-page.${
      format === "html" ? "html" : format === "react" ? "jsx" : "vue"
    }`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Export Code</h2>
            <p className="text-sm text-gray-600 mt-1">
              Download or copy your landing page code
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-md transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Format Selector */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex space-x-3">
            <button
              onClick={() => setFormat("html")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                format === "html"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              HTML + Tailwind
            </button>
            <button
              onClick={() => setFormat("react")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                format === "react"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              React
            </button>
            <button
              onClick={() => setFormat("vue")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                format === "vue"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Vue
            </button>
          </div>
        </div>

        {/* Code Display */}
        <div className="flex-1 overflow-hidden p-6">
          <div className="h-full bg-gray-900 rounded-lg overflow-hidden">
            <pre className="h-full overflow-auto p-4 text-sm">
              <code className="text-gray-100 font-mono">{code}</code>
            </pre>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={handleCopy}
            className="flex items-center px-6 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg font-medium transition"
          >
            {copied ? (
              <>
                <Check size={18} className="mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy size={18} className="mr-2" />
                Copy Code
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center px-6 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg font-medium transition"
          >
            <Download size={18} className="mr-2" />
            Download File
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportDialog;
