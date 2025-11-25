# 📘 Component Library Builder & Export System

**Version:** 1.0  
**Purpose:** Enable users to build custom UI sections/pages using pre-stored components,
preview live, and export code.  
**Authentication:** Not required (MVP/Testing Mode)

---

## 🔶 Overview

A drag-and-drop component builder that allows developers and designers to:

-   ✅ Use pre-stored component library
-   ✅ Build custom sections/pages visually
-   ✅ Customize component properties in real-time
-   ✅ Preview layouts instantly
-   ✅ Export to multiple formats (HTML, HTML+Tailwind, React, Vue)

---

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or next available port).

### Build for Production

```bash
npm run build
```

---

## 🏗️ System Architecture

### Frontend Stack

-   **React** - UI framework
-   **TypeScript** - Type safety
-   **Vite** - Build tool
-   **Tailwind CSS** - Styling
-   **React DnD** - Drag and drop functionality
-   **Lucide React** - Icons

### Project Structure

```
src/
├── components/          # UI Components
│   ├── Canvas.tsx              # Main canvas for building
│   ├── CanvasNode.tsx          # Individual node renderer
│   ├── ComponentPanel.tsx      # Component library panel
│   ├── ComponentUpload.tsx     # Upload custom components
│   ├── ExportDialog.tsx        # Code export modal
│   └── PropertiesPanel.tsx     # Property editor
├── data/                # Data layer
│   └── defaultComponents.ts    # Pre-loaded components
├── pages/               # Page components
│   ├── Builder.tsx             # Main builder page
│   ├── Home.tsx                # Landing page
│   └── NotFound.tsx            # 404 page
├── types/               # TypeScript types
│   ├── component.ts            # Component schema types
│   └── layout.ts               # Layout structure types
└── utils/               # Utility functions
    └── codeGenerator.ts        # Export code generator

public/
└── components.json      # Public API for testing components
```

---

## 📦 Component Schema Standard

Each component must follow this strict schema:

```json
{
	"id": "button_primary",
	"name": "Primary Button",
	"category": "Buttons",
	"props": {
		"label": { "type": "string", "default": "Click Me" },
		"size": { "type": "string", "enum": ["sm", "md", "lg"], "default": "md" },
		"color": { "type": "string", "default": "blue" }
	},
	"allowChildren": false,
	"templates": {
		"html": "<button class='btn btn-{{size}} btn-{{color}}'>{{label}}</button>",
		"tailwind": "<button class='px-4 py-2 rounded bg-{{color}}-600 text-white'>{{label}}</button>",
		"react": "<button className={`btn btn-${props.size} btn-${props.color}`}>{props.label}</button>",
		"vue": "<button class='btn' :class='[`btn-${size}`, `btn-${color}`]'>{{ label }}</button>"
	}
}
```

### Schema Fields

| Field           | Type    | Description                                         |
| --------------- | ------- | --------------------------------------------------- |
| `id`            | string  | Unique component identifier                         |
| `name`          | string  | Display name                                        |
| `category`      | string  | Category for grouping (e.g., "Buttons", "Sections") |
| `props`         | object  | Component properties with types and defaults        |
| `allowChildren` | boolean | Whether component can contain child components      |
| `templates`     | object  | Code templates for each export format               |

---

## 🎨 Layout JSON Structure

The internal representation of the page layout:

```json
{
	"type": "page",
	"children": [
		{
			"id": "node_abc123",
			"component": "hero_section",
			"props": {
				"title": "Welcome",
				"subtitle": "Build anything"
			},
			"children": [
				{
					"id": "node_def456",
					"component": "button_primary",
					"props": {
						"label": "Get Started",
						"size": "lg"
					}
				}
			]
		}
	]
}
```

This layout JSON serves as:

-   ✅ Single source of truth
-   ✅ Preview rendering data
-   ✅ Export compilation source
-   ✅ Undo/Redo history

---

## 🛠️ Feature Guide

### 1. Component Panel (Left Side)

**Purpose:** Browse and select components

**Features:**

-   Components grouped by category
-   Drag-and-drop to canvas
-   Visual preview thumbnails
-   Quick search/filter (coming soon)

**Pre-loaded Components:**

-   **Buttons:** Primary Button
-   **Sections:** Hero Section
-   **Content:** Text Block
-   **Media:** Image Block
-   **Layout:** Container, Card

### 2. Canvas (Middle)

**Purpose:** Build your layout visually

**Features:**

-   Drag components from panel
-   Drop to add to canvas
-   Nested components (if allowed)
-   Reorder components
-   Delete components
-   Select for editing

**Interactions:**

-   Click node to select
-   Hover to see controls
-   Drag to reorder (coming soon)

### 3. Properties Panel (Right Side)

**Purpose:** Edit selected component properties

**Features:**

-   Dynamic form based on component schema
-   Text inputs for strings
-   Dropdowns for enums
-   Number inputs for numeric values
-   Checkboxes for booleans
-   Real-time preview updates

### 4. Top Toolbar

**Actions:**

-   **Add Component:** Upload custom JSON components
-   **Undo/Redo:** Navigate history (coming soon)
-   **Save:** Save project (coming soon)
-   **Export:** Generate and download code

---

## 📤 Export System

### Supported Formats

1. **HTML + CSS**

    - Pure HTML with embedded styles
    - No dependencies
    - Ready to use

2. **HTML + Tailwind CSS**

    - Uses Tailwind CDN
    - Modern utility-first CSS
    - Responsive by default

3. **React Component**

    - JSX format
    - Props-based
    - Ready for import

4. **Vue Component**
    - Single File Component (SFC)
    - Template + Script + Style
    - Vue 3 compatible

### Export Flow

1. Click **Export** button
2. Select desired format
3. Preview generated code
4. Click **Download**
5. File downloads with appropriate extension

### Generated Output

```
exported-component.html    // HTML format
exported-component.jsx     // React format
exported-component.vue     // Vue format
```

---

## 🧪 Testing with Custom Components

### Method 1: Upload JSON File

1. Click **"Add Component"** button
2. Choose **"Upload JSON File"**
3. Select your `.json` file
4. Component added to library

### Method 2: Paste JSON

1. Click **"Add Component"** button
2. Choose **"Paste JSON"**
3. Paste your component schema
4. Click **"Add Component"**

### Method 3: Edit defaultComponents.ts

For development, edit:

```
src/data/defaultComponents.ts
```

Add your component to the array:

```typescript
export const defaultComponents: Component[] = [
	// ... existing components
	{
		id: "my_component",
		name: "My Component",
		// ... rest of schema
	},
];
```

### Method 4: Public API (JSON)

Place components in:

```
public/components.json
```

This file can be served as a static API for testing.

---

## 🎯 Core Features Status

| Feature            | Status  | Description                     |
| ------------------ | ------- | ------------------------------- |
| Component Library  | ✅ Done | Pre-loaded components available |
| Drag & Drop        | ✅ Done | React DnD integration           |
| Properties Editor  | ✅ Done | Dynamic form generation         |
| Live Preview       | ✅ Done | Canvas renders in real-time     |
| Export HTML        | ✅ Done | Pure HTML generation            |
| Export Tailwind    | ✅ Done | Tailwind CSS generation         |
| Export React       | ✅ Done | JSX component generation        |
| Export Vue         | ✅ Done | SFC generation                  |
| Component Upload   | ✅ Done | JSON upload & paste             |
| Nested Components  | ✅ Done | Parent-child relationships      |
| Component Deletion | ✅ Done | Remove nodes from tree          |
| Node Selection     | ✅ Done | Click to select & edit          |

---

## 🔮 Roadmap (v2)

### Planned Features

-   [ ] **Undo/Redo** - State timeline
-   [ ] **Save/Load Projects** - LocalStorage or cloud
-   [ ] **Authentication** - User accounts
-   [ ] **Component Marketplace** - Share & download components
-   [ ] **AI Section Generator** - Auto-generate from description
-   [ ] **Team Collaboration** - Multi-user editing
-   [ ] **Theme Presets** - Color & typography systems
-   [ ] **Responsive Preview** - Mobile/tablet/desktop views
-   [ ] **Copy Code** - Copy directly from preview
-   [ ] **Component Variants** - Multiple style variations
-   [ ] **Global Styles** - CSS variables & themes
-   [ ] **Asset Manager** - Upload & manage images
-   [ ] **Version History** - Track changes over time

---

## 🧩 Default Components

### Buttons

-   **Primary Button** - Standard call-to-action button
    -   Props: label, size (sm/md/lg), color (blue/red/green)

### Sections

-   **Hero Section** - Page header with title and subtitle
    -   Props: title, subtitle, backgroundImage
    -   Supports children

### Content

-   **Text Block** - Paragraph text content
    -   Props: content, size (sm/md/lg)

### Media

-   **Image Block** - Responsive image
    -   Props: src, alt, width

### Layout

-   **Container** - Content wrapper with max-width

    -   Props: padding, maxWidth
    -   Supports children

-   **Card** - Elevated content card
    -   Props: title, shadow
    -   Supports children

---

## 🐛 Error Handling

The system gracefully handles errors:

| Error Type        | Handling                 |
| ----------------- | ------------------------ |
| Missing Component | Shows error placeholder  |
| Invalid Props     | Uses default values      |
| Invalid Nesting   | Blocks with message      |
| Broken JSON       | Shows toast notification |
| Export Failure    | Fallback to HTML format  |

---

## 🔧 Development Notes

### Performance Optimizations

-   **Debounced Updates** - Property changes debounced
-   **Component Template Caching** - Templates cached in memory
-   **Selective Re-rendering** - Only modified nodes re-render
-   **Lazy Category Loading** - Large libraries load on-demand

### Code Style

-   **Pure Functions** - All export generators are pure
-   **Immutable State** - React state managed immutably
-   **Type Safety** - Full TypeScript coverage
-   **Component Isolation** - Each component self-contained

### Template System

Templates use simple string replacement:

-   `{{propName}}` - Replaced with prop value
-   `{props.propName}` - React syntax
-   `{{ propName }}` - Vue syntax

---

## 📝 Example Workflow

1. **Start Builder**

    ```bash
    npm run dev
    ```

2. **Add Components**

    - Drag "Hero Section" to canvas
    - Drag "Button" into Hero Section
    - Drag "Image Block" below Hero

3. **Customize Properties**

    - Select Hero Section
    - Change title: "Welcome to My App"
    - Change subtitle: "Build faster than ever"

4. **Export Code**

    - Click Export button
    - Select "React" format
    - Preview generated code
    - Click Download

5. **Use in Your Project**

    ```jsx
    import ExportedComponent from "./exported-component";

    function App() {
    	return <ExportedComponent />;
    }
    ```

---

## 🤝 Contributing

This is an MVP/Testing version. To add features:

1. Fork the repository
2. Create feature branch
3. Follow TypeScript conventions
4. Add types for new features
5. Test thoroughly
6. Submit pull request

---

## 📄 License

MIT License - Free to use for personal and commercial projects

---

## 📞 Support

For issues or questions:

-   Check the code comments
-   Review component schemas
-   Test with sample components from `public/components.json`

---

## 🎉 Quick Start Example

Try this custom component:

```json
{
	"id": "pricing_card",
	"name": "Pricing Card",
	"category": "Marketing",
	"props": {
		"plan": { "type": "string", "default": "Pro" },
		"price": { "type": "string", "default": "$29" },
		"features": { "type": "string", "default": "Feature 1, Feature 2" }
	},
	"allowChildren": false,
	"templates": {
		"html": "<div class='pricing-card'><h3>{{plan}}</h3><div class='price'>{{price}}</div><p>{{features}}</p></div>",
		"tailwind": "<div class='bg-white p-6 rounded-lg shadow-lg border-2 border-gray-200'><h3 class='text-2xl font-bold mb-2'>{{plan}}</h3><div class='text-4xl font-bold text-blue-600 mb-4'>{{price}}</div><p class='text-gray-600'>{{features}}</p></div>",
		"react": "<div className='bg-white p-6 rounded-lg shadow-lg border-2 border-gray-200'><h3 className='text-2xl font-bold mb-2'>{props.plan}</h3><div className='text-4xl font-bold text-blue-600 mb-4'>{props.price}</div><p className='text-gray-600'>{props.features}</p></div>",
		"vue": "<div class='bg-white p-6 rounded-lg shadow-lg border-2 border-gray-200'><h3 class='text-2xl font-bold mb-2'>{{ plan }}</h3><div class='text-4xl font-bold text-blue-600 mb-4'>{{ price }}</div><p class='text-gray-600'>{{ features }}</p></div>"
	}
}
```

Paste this into "Add Component" → "Paste JSON" to test!

---

**Built with ❤️ for developers who want to build faster**
