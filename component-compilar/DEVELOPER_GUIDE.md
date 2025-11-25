# 🛠️ Developer Implementation Guide

This document provides technical implementation details for the Component Library Builder
system.

---

## 📐 Architecture Deep Dive

### Data Flow

```
User Action → State Update → React Re-render → Canvas Update → Preview Refresh
     ↓
Layout JSON (Single Source of Truth)
     ↓
Export System → Code Generation → Download
```

### State Management

The application uses React's built-in state management:

```typescript
// Main state in Builder.tsx
const [components, setComponents] = useState<Component[]>(defaultComponents);
const [layout, setLayout] = useState<LayoutNode[]>([]);
const [selectedNodeId, setSelectedNodeId] = useState<string>();
```

**State Flow:**

1. User drags component → `addComponent()` called
2. Layout state updated with new node
3. Canvas re-renders with new layout
4. Properties panel updates for selected node

---

## 🔧 Core Systems

### 1. Component System

**File:** `src/types/component.ts`

```typescript
export interface Component {
	id: string; // Unique identifier
	name: string; // Display name
	category: string; // Grouping category
	props: Record<string, PropConfig>; // Component properties
	allowChildren: boolean; // Can contain child components?
	templates: {
		// Export templates
		html: string;
		tailwind: string;
		react: string;
		vue: string;
	};
	thumbnail?: string; // Optional preview image
}
```

**PropConfig Schema:**

```typescript
interface PropConfig {
	type: "string" | "number" | "boolean" | "array" | "object";
	default: any; // Default value
	enum?: string[]; // Allowed values (for dropdowns)
}
```

### 2. Layout System

**File:** `src/types/layout.ts`

```typescript
export interface LayoutNode {
	id: string; // Unique node ID
	component: string; // Reference to component ID
	props: Record<string, any>; // Current prop values
	children?: LayoutNode[]; // Child nodes (if allowed)
}
```

**Tree Structure:**

-   Root-level nodes in `layout` array
-   Each node can have `children` array
-   Recursive structure supports infinite nesting

### 3. Drag & Drop System

**Library:** react-dnd + react-dnd-html5-backend

**Component Panel (Source):**

```typescript
const [{ isDragging }, drag] = useDrag(() => ({
	type: "component",
	item: { component }, // Component data
	collect: (monitor) => ({
		isDragging: monitor.isDragging(),
	}),
}));
```

**Canvas (Target):**

```typescript
const [{ isOver }, drop] = useDrop(() => ({
	accept: "component",
	drop: (item: { component: Component }) => {
		onAddComponent(item.component);
	},
	collect: (monitor) => ({
		isOver: monitor.isOver(),
	}),
}));
```

**Nested Drop Targets:**

-   Canvas = Root level drop
-   CanvasNode = Child level drop (if allowChildren)

---

## 🎨 Rendering System

### Component Preview Rendering

**File:** `src/components/CanvasNode.tsx`

**Method:** Switch statement based on component ID

```typescript
const renderContent = () => {
	switch (node.component) {
		case "button_primary":
			return <button className="...">{props.label}</button>;
		case "hero_section":
			return (
				<div className="...">
					<h1>{props.title}</h1>
				</div>
			);
		// ... more cases
	}
};
```

**Why not template-based?**

-   Preview needs real React components
-   Better performance than HTML parsing
-   Full access to React/Tailwind features

**Template system used for:** Export only

---

## 🏭 Code Generation System

**File:** `src/utils/codeGenerator.ts`

### Algorithm

```typescript
export const generateCode = (
	layout: LayoutNode[],
	components: Component[],
	format: "html" | "tailwind" | "react" | "vue"
): string => {
	// 1. Create component lookup map
	const componentMap = new Map(components.map((c) => [c.id, c]));

	// 2. Recursive rendering function
	const renderNode = (node: LayoutNode, depth = 0): string => {
		const component = componentMap.get(node.component);
		let template = component.templates[format];

		// 3. Replace template variables
		Object.entries(node.props).forEach(([key, value]) => {
			template = template.replace(`{{${key}}}`, value);
		});

		// 4. Handle children recursively
		if (node.children) {
			const childrenCode = node.children
				.map((child) => renderNode(child, depth + 1))
				.join("\n");
			// Insert children into template
		}

		return template;
	};

	// 5. Process all root nodes
	const code = layout.map((node) => renderNode(node)).join("\n\n");

	// 6. Wrap in format-specific container
	return wrapCode(code, format);
};
```

### Template Variable Replacement

**Supported Patterns:**

1. **Basic replacement:**

    ```
    {{label}} → "Click Me"
    ```

2. **React props:**

    ```
    {props.label} → Preserved for React
    ```

3. **Vue interpolation:**
    ```
    {{ label }} → Preserved for Vue
    ```

### Format-Specific Wrappers

**HTML:**

```html
<!DOCTYPE html>
<html>
	<head>
		<style>
			/* Generated styles */
		</style>
	</head>
	<body>
		<!-- Generated components -->
	</body>
</html>
```

**React:**

```jsx
import React from "react";

const ExportedComponent = (props) => {
	return <>{/* Generated components */}</>;
};

export default ExportedComponent;
```

---

## 🔄 State Operations

### Add Component

```typescript
const addComponent = (component: Component, parentId?: string) => {
	// 1. Create new node with default props
	const newNode: LayoutNode = {
		id: generateId(),
		component: component.id,
		props: extractDefaults(component.props),
		children: component.allowChildren ? [] : undefined,
	};

	// 2. Add to parent or root
	if (parentId) {
		setLayout(
			updateNode(layout, parentId, (node) => ({
				...node,
				children: [...(node.children || []), newNode],
			}))
		);
	} else {
		setLayout([...layout, newNode]);
	}
};
```

### Update Props

```typescript
const updateNodeProps = (nodeId: string, props: Record<string, any>) => {
	const updateNode = (nodes: LayoutNode[]): LayoutNode[] => {
		return nodes.map((node) => {
			if (node.id === nodeId) {
				return { ...node, props }; // Immutable update
			}
			if (node.children) {
				return {
					...node,
					children: updateNode(node.children), // Recursive
				};
			}
			return node;
		});
	};
	setLayout(updateNode(layout));
};
```

### Delete Node

```typescript
const deleteNode = (nodeId: string) => {
	const removeNode = (nodes: LayoutNode[]): LayoutNode[] => {
		return nodes
			.filter((node) => node.id !== nodeId) // Remove target
			.map((node) => ({
				...node,
				children: node.children ? removeNode(node.children) : undefined,
			}));
	};
	setLayout(removeNode(layout));
};
```

---

## 🎛️ Properties Panel Implementation

### Dynamic Form Generation

```typescript
const renderPropInput = (propName: string, propConfig: PropConfig) => {
	const currentValue = selectedNode.props?.[propName] ?? propConfig.default;

	switch (propConfig.type) {
		case "string":
			if (propConfig.enum) {
				return <select>{/* Dropdown */}</select>;
			}
			return <input type="text" />;

		case "number":
			return <input type="number" />;

		case "boolean":
			return <input type="checkbox" />;
	}
};
```

**Features:**

-   Auto-generates form from component schema
-   Supports string, number, boolean types
-   Enum values → Dropdown select
-   Real-time updates via `onChange`

---

## 📤 Export Dialog System

**File:** `src/components/ExportDialog.tsx`

### Features

1. **Format Selection**

    ```typescript
    const [selectedFormat, setSelectedFormat] = useState<
    	"html" | "tailwind" | "react" | "vue"
    >("html");
    ```

2. **Code Preview**

    ```tsx
    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto">
    	<code>{generatedCode}</code>
    </pre>
    ```

3. **Download**
    ```typescript
    const handleDownload = () => {
    	const blob = new Blob([generatedCode], { type: "text/plain" });
    	const url = URL.createObjectURL(blob);
    	const a = document.createElement("a");
    	a.href = url;
    	a.download = fileName;
    	a.click();
    };
    ```

---

## 🔍 Component Upload System

**File:** `src/components/ComponentUpload.tsx`

### Upload Methods

**1. File Upload:**

```typescript
const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
	const file = event.target.files?.[0];
	const reader = new FileReader();
	reader.onload = (e) => {
		const component = JSON.parse(e.target?.result as string);
		onAddComponent(component);
	};
	reader.readAsText(file);
};
```

**2. JSON Paste:**

```typescript
const handleJsonSubmit = () => {
	const component = JSON.parse(jsonInput);
	onAddComponent(component);
};
```

### Validation

Currently basic JSON parsing validation. Future enhancements:

```typescript
// TODO: Schema validation
const validateComponent = (component: any): boolean => {
	return (
		component.id &&
		component.name &&
		component.category &&
		component.props &&
		component.templates &&
		component.templates.html &&
		component.templates.react &&
		component.templates.vue &&
		component.templates.tailwind
	);
};
```

---

## 🎯 Performance Considerations

### Debouncing Props Updates

```typescript
// TODO: Implement debouncing
import { useDebouncedCallback } from "use-debounce";

const debouncedUpdate = useDebouncedCallback(
	(nodeId, props) => updateNodeProps(nodeId, props),
	300 // 300ms delay
);
```

### Component Template Caching

```typescript
// In codeGenerator.ts
const templateCache = new Map<string, string>();

const getTemplate = (componentId: string, format: string): string => {
	const key = `${componentId}-${format}`;
	if (!templateCache.has(key)) {
		templateCache.set(key, component.templates[format]);
	}
	return templateCache.get(key)!;
};
```

### Selective Re-rendering

```typescript
// Use React.memo for components that don't change often
export default React.memo(CanvasNode, (prevProps, nextProps) => {
	return (
		prevProps.node.id === nextProps.node.id &&
		prevProps.isSelected === nextProps.isSelected &&
		JSON.stringify(prevProps.node.props) === JSON.stringify(nextProps.node.props)
	);
});
```

---

## 🧪 Testing Strategy

### Component Testing

```typescript
// Example test for component addition
describe("Builder", () => {
	it("should add component to canvas", () => {
		const { getByText, getAllByText } = render(<Builder />);

		// Drag component
		const button = getByText("Primary Button");
		fireEvent.dragStart(button);

		// Drop on canvas
		const canvas = getByTestId("canvas");
		fireEvent.drop(canvas);

		// Verify component added
		expect(getAllByText("Click Me")).toHaveLength(1);
	});
});
```

### Code Generation Testing

```typescript
describe("codeGenerator", () => {
	it("should generate correct HTML", () => {
		const layout: LayoutNode[] = [
			{
				id: "1",
				component: "button_primary",
				props: { label: "Test", size: "md", color: "blue" },
			},
		];

		const html = generateCode(layout, defaultComponents, "html");
		expect(html).toContain("<button");
		expect(html).toContain("Test");
	});
});
```

---

## 🔮 Future Architecture

### Undo/Redo System

```typescript
interface HistoryState {
	past: LayoutNode[][];
	present: LayoutNode[];
	future: LayoutNode[][];
}

const [history, setHistory] = useState<HistoryState>({
	past: [],
	present: [],
	future: [],
});

const undo = () => {
	const newPast = history.past.slice(0, -1);
	const newPresent = history.past[history.past.length - 1];
	setHistory({
		past: newPast,
		present: newPresent,
		future: [history.present, ...history.future],
	});
	setLayout(newPresent);
};
```

### Save/Load System

```typescript
// Save to localStorage
const saveProject = (name: string) => {
	const project = {
		name,
		layout,
		components,
		createdAt: Date.now(),
	};
	localStorage.setItem(`project_${name}`, JSON.stringify(project));
};

// Load from localStorage
const loadProject = (name: string) => {
	const data = localStorage.getItem(`project_${name}`);
	const project = JSON.parse(data);
	setLayout(project.layout);
	setComponents(project.components);
};
```

### Backend API (Future)

```typescript
// API endpoints
POST   /api/components        // Upload component
GET    /api/components        // Get all components
GET    /api/components/:id    // Get specific component
DELETE /api/components/:id    // Delete component

POST   /api/projects          // Save project
GET    /api/projects          // Get user projects
GET    /api/projects/:id      // Get specific project
PUT    /api/projects/:id      // Update project
DELETE /api/projects/:id      // Delete project
```

---

## 📚 Code Conventions

### Naming

-   Components: PascalCase (`ComponentPanel.tsx`)
-   Utilities: camelCase (`codeGenerator.ts`)
-   Types: PascalCase (`Component`, `LayoutNode`)
-   Props interfaces: PascalCase with "Props" suffix (`CanvasProp`)

### File Organization

```
ComponentName.tsx
├── Imports
├── Type definitions
├── Helper functions
├── Main component
└── Export
```

### Type Safety

```typescript
// Always define prop types
interface ComponentProps {
	items: Item[];
	onSelect: (id: string) => void;
}

// Use strict types, avoid 'any'
const processData = (data: unknown): ProcessedData => {
	// Type guard
	if (!isValidData(data)) {
		throw new Error("Invalid data");
	}
	return data as ProcessedData;
};
```

---

## 🔧 Debugging Tips

### React DevTools

```typescript
// Add display names for debugging
ComponentPanel.displayName = "ComponentPanel";
Canvas.displayName = "Canvas";
```

### Console Logging

```typescript
// Layout debugging
console.log("Current layout:", JSON.stringify(layout, null, 2));

// Drag & Drop debugging
console.log("Dragging:", item);
console.log("Drop target:", targetId);
```

### Error Boundaries

```typescript
class ErrorBoundary extends React.Component {
	componentDidCatch(error, errorInfo) {
		console.error("Component error:", error, errorInfo);
	}

	render() {
		return this.props.children;
	}
}
```

---

## 📝 Adding New Features

### Adding a New Export Format

1. **Update types:**

    ```typescript
    type ExportFormat = "html" | "tailwind" | "react" | "vue" | "angular";
    ```

2. **Add template field:**

    ```typescript
    templates: {
    	// ... existing
    	angular: "<button>{{label}}</button>";
    }
    ```

3. **Update generator:**
    ```typescript
    case 'angular':
      return `/* Angular code wrapper */`;
    ```

### Adding a New Property Type

1. **Update PropConfig:**

    ```typescript
    type: "string" | "number" | "boolean" | "color" | "image";
    ```

2. **Update form renderer:**
    ```typescript
    case 'color':
      return <input type="color" />;
    ```

---

## 🎓 Learning Resources

### React DnD

-   [Official Docs](https://react-dnd.github.io/react-dnd/)
-   Drag sources & drop targets
-   Monitor state tracking

### TypeScript

-   Strict mode enabled
-   Type inference
-   Generic types for reusable code

### Tailwind CSS

-   Utility-first CSS
-   JIT compiler
-   Custom configuration

---

## 🤝 Contributing Guidelines

1. **Fork & Branch**

    ```bash
    git checkout -b feature/new-feature
    ```

2. **Code Style**

    - Use TypeScript strict mode
    - Add prop types
    - Comment complex logic

3. **Testing**

    - Test new features manually
    - Add unit tests for utilities
    - Test all export formats

4. **Documentation**

    - Update README.md
    - Add JSDoc comments
    - Update this guide

5. **Pull Request**
    - Clear description
    - Screenshots if UI changes
    - List breaking changes

---

**Happy Coding! 🚀**
