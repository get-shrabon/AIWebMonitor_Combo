# 🧪 Testing Guide - Component Library Builder

This guide provides comprehensive testing scenarios to ensure all features work correctly.

---

## 🎯 Testing Checklist

### ✅ Basic Functionality

-   [ ] Application loads without errors
-   [ ] All components visible in left panel
-   [ ] Canvas shows empty state message
-   [ ] Properties panel shows "Select a component" message
-   [ ] Export button is visible and clickable

---

## 📋 Test Scenarios

### 1. Component Panel Tests

#### Test 1.1: Component Display

**Steps:**

1. Open the application
2. Check left sidebar

**Expected:**

-   Components grouped by category:
    -   Buttons (1 component)
    -   Sections (1 component)
    -   Content (1 component)
    -   Media (1 component)
    -   Layout (3 components)
    -   Navigation (1 component)
-   Each component shows name and category
-   Hover effect on components

#### Test 1.2: Component Drag Initiation

**Steps:**

1. Hover over "Primary Button"
2. Click and hold mouse button
3. Start dragging

**Expected:**

-   Component becomes semi-transparent
-   Cursor shows drag indicator
-   Component follows mouse movement

---

### 2. Canvas Tests

#### Test 2.1: First Component Drop

**Steps:**

1. Drag "Primary Button" from panel
2. Drop onto canvas

**Expected:**

-   Empty state message disappears
-   Button component appears on canvas
-   Button shows "Click Me" text
-   Component is clickable

#### Test 2.2: Multiple Components

**Steps:**

1. Add "Hero Section"
2. Add "Text Block"
3. Add "Image Block"

**Expected:**

-   All components visible
-   Components stacked vertically
-   Each component maintains its styling
-   Scroll appears if needed

#### Test 2.3: Component Selection

**Steps:**

1. Click on any component in canvas

**Expected:**

-   Component gets blue border (selected state)
-   Properties panel updates with component details
-   Delete and Move buttons appear on hover

#### Test 2.4: Component Deletion

**Steps:**

1. Select a component
2. Hover to reveal controls
3. Click red delete button

**Expected:**

-   Component removed from canvas
-   Layout updates immediately
-   Properties panel resets
-   No errors in console

---

### 3. Nested Components Tests

#### Test 3.1: Adding Child to Container

**Steps:**

1. Add "Container" to canvas
2. Drag "Button" and drop inside Container

**Expected:**

-   Button appears inside Container
-   Container shows nested structure
-   Indentation visible in UI

#### Test 3.2: Adding Multiple Children

**Steps:**

1. Add "Hero Section" to canvas
2. Add "Button" inside Hero
3. Add "Text Block" inside Hero

**Expected:**

-   Both children visible inside Hero
-   Children stack vertically
-   Hero section maintains layout

#### Test 3.3: Nested Grid Layout

**Steps:**

1. Add "Grid Layout" (3 columns)
2. Add 3 "Card" components inside Grid
3. Add "Button" inside each Card

**Expected:**

-   Grid displays 3 columns
-   Cards distributed across columns
-   Buttons visible inside cards
-   Layout is responsive

#### Test 3.4: Prevent Invalid Nesting

**Steps:**

1. Add "Button" to canvas
2. Try to drag another component into Button

**Expected:**

-   Drop should be blocked (Button has allowChildren: false)
-   No drop zone indicator appears
-   Component not added as child

---

### 4. Properties Panel Tests

#### Test 4.1: String Input

**Steps:**

1. Select "Primary Button"
2. Change "label" to "Get Started"
3. Press Enter or click outside

**Expected:**

-   Button text updates immediately
-   Canvas reflects change
-   No page reload

#### Test 4.2: Dropdown Selection

**Steps:**

1. Select "Primary Button"
2. Change "size" from "md" to "lg"

**Expected:**

-   Button size increases
-   Dropdown shows selected value
-   Canvas updates instantly

#### Test 4.3: Multiple Property Changes

**Steps:**

1. Select "Hero Section"
2. Change title to "Welcome"
3. Change subtitle to "Start Building"

**Expected:**

-   Both changes applied
-   Hero shows new text
-   Gradient background maintained

#### Test 4.4: Image URL Update

**Steps:**

1. Select "Image Block"
2. Change src to different URL
3. Update alt text

**Expected:**

-   New image loads
-   Alt text updated
-   Image maintains responsive sizing

---

### 5. Component Upload Tests

#### Test 5.1: Upload via JSON Paste

**Steps:**

1. Click "Add Component" button
2. Select "Paste JSON" tab
3. Paste this JSON:

```json
{
	"id": "test_button",
	"name": "Test Button",
	"category": "Custom",
	"props": {
		"text": { "type": "string", "default": "Test" }
	},
	"allowChildren": false,
	"templates": {
		"html": "<button>{{text}}</button>",
		"tailwind": "<button class='bg-blue-500 text-white px-4 py-2'>{{text}}</button>",
		"react": "<button>{props.text}</button>",
		"vue": "<button>{{ text }}</button>"
	}
}
```

4. Click "Add Component"

**Expected:**

-   Modal closes
-   New "Custom" category appears
-   "Test Button" visible in panel
-   Can be dragged to canvas

#### Test 5.2: Upload via File

**Steps:**

1. Click "Add Component"
2. Click "Upload JSON File"
3. Select `example-component.json` from public folder
4. File uploads

**Expected:**

-   Component added to library
-   Appears in correct category
-   Can be used immediately

#### Test 5.3: Invalid JSON Handling

**Steps:**

1. Click "Add Component"
2. Paste invalid JSON: `{ "id": "test" }`
3. Click Add

**Expected:**

-   Alert shows "Invalid JSON format"
-   Component not added
-   Modal remains open

---

### 6. Export Tests

#### Test 6.1: HTML Export

**Steps:**

1. Build a simple layout (Hero + Button)
2. Click "Export" button
3. Select "HTML" format
4. Review generated code

**Expected:**

-   Modal opens with code preview
-   Code includes `<!DOCTYPE html>`
-   Embedded CSS styles present
-   Component markup correct
-   Download button enabled

#### Test 6.2: Tailwind Export

**Steps:**

1. Use same layout
2. Select "TAILWIND" format

**Expected:**

-   Code includes Tailwind CDN link
-   Utility classes used (bg-blue-600, px-4, etc.)
-   No custom CSS needed
-   Proper HTML structure

#### Test 6.3: React Export

**Steps:**

1. Build nested layout (Hero > Button + Text)
2. Select "REACT" format

**Expected:**

-   Code includes React import
-   Component function defined
-   Props syntax: `{props.label}`
-   JSX format correct
-   Export statement present

#### Test 6.4: Vue Export

**Steps:**

1. Use same layout
2. Select "VUE" format

**Expected:**

-   Template section present
-   Script section with export
-   Style section (scoped)
-   Vue syntax: `{{ label }}`
-   SFC structure correct

#### Test 6.5: Download Export

**Steps:**

1. Select any format
2. Click "Download" button

**Expected:**

-   File downloads automatically
-   Correct file extension (.html, .jsx, .vue)
-   File contains generated code
-   File name: `exported-component.*`

#### Test 6.6: Complex Export

**Steps:**

1. Build complex layout:
    - Navbar
    - Hero Section
        - Button (child)
    - Grid (3 columns)
        - 3 Cards (children)
            - Text in each card
    - Container
        - Image
2. Export as React

**Expected:**

-   All components included
-   Nested structure preserved
-   Props properly replaced
-   Code is syntactically correct
-   Indentation proper

---

### 7. State Management Tests

#### Test 7.1: Multiple Selections

**Steps:**

1. Add 3 components
2. Select first component
3. Select second component
4. Select third component

**Expected:**

-   Only one component selected at a time
-   Previous selection deselected
-   Properties panel updates each time

#### Test 7.2: Delete Selected Component

**Steps:**

1. Select a component
2. Delete it
3. Check properties panel

**Expected:**

-   Component removed
-   Selection cleared
-   Properties panel shows default message
-   No errors

#### Test 7.3: Modify Then Delete

**Steps:**

1. Add Button
2. Change label to "Test"
3. Immediately delete button
4. Add new Button

**Expected:**

-   New button has default label "Click Me"
-   Previous state not carried over
-   No state corruption

---

### 8. UI/UX Tests

#### Test 8.1: Responsive Layout

**Steps:**

1. Resize browser window

**Expected:**

-   Panels remain functional
-   Canvas scrolls if needed
-   No layout breaks
-   Components remain visible

#### Test 8.2: Hover States

**Steps:**

1. Hover over various UI elements

**Expected:**

-   Buttons show hover effect
-   Components show hover effect
-   Cursor changes appropriately
-   Tooltips appear (if implemented)

#### Test 8.3: Visual Feedback

**Steps:**

1. Drag component over canvas

**Expected:**

-   Canvas background changes (blue tint)
-   Drop zone clearly indicated
-   Cursor shows drag state

#### Test 8.4: Empty States

**Steps:**

1. Clear all components from canvas

**Expected:**

-   Empty state message appears
-   "Start Building" text visible
-   Dashed border shown
-   Instructions clear

---

### 9. Performance Tests

#### Test 9.1: Many Components

**Steps:**

1. Add 20+ components to canvas
2. Scroll through canvas
3. Select different components
4. Update properties

**Expected:**

-   No lag or slowdown
-   Smooth scrolling
-   Instant property updates
-   No memory leaks

#### Test 9.2: Deep Nesting

**Steps:**

1. Create nested structure:
    - Container > Card > Container > Card > Button
2. Select deepest component
3. Update its properties

**Expected:**

-   Selection works correctly
-   Properties update properly
-   No stack overflow
-   Canvas renders correctly

#### Test 9.3: Rapid Changes

**Steps:**

1. Select a component
2. Rapidly change multiple properties
3. Switch between components quickly

**Expected:**

-   All changes applied
-   No missed updates
-   State remains consistent
-   No race conditions

---

### 10. Edge Cases

#### Test 10.1: Special Characters

**Steps:**

1. Add Text Block
2. Enter special characters: `<script>alert('test')</script>`
3. View in canvas

**Expected:**

-   Text displayed safely
-   No script execution
-   Proper escaping applied

#### Test 10.2: Very Long Text

**Steps:**

1. Add Text Block
2. Enter 500+ character string

**Expected:**

-   Text displays properly
-   Canvas doesn't break
-   Scrolling works
-   Export includes full text

#### Test 10.3: Invalid Image URL

**Steps:**

1. Add Image Block
2. Set src to invalid URL: "not-a-url"

**Expected:**

-   Broken image placeholder shown
-   No error thrown
-   Other components unaffected

#### Test 10.4: Empty Properties

**Steps:**

1. Add Button
2. Clear label text (make it empty)

**Expected:**

-   Button still renders
-   Uses fallback text or empty
-   No crash

---

## 🐛 Known Issues to Test

### Issue 1: Drag and Drop on Touch Devices

**Status:** Not tested **Test:** Try on tablet/mobile **Expected:** May not work (HTML5
DnD limitation)

### Issue 2: Undo/Redo

**Status:** Not implemented **Test:** Try Ctrl+Z **Expected:** Nothing happens (feature
pending)

### Issue 3: Save/Load

**Status:** Not implemented **Test:** Refresh page **Expected:** Work is lost (feature
pending)

---

## 🔍 Browser Compatibility

Test in these browsers:

-   [ ] Chrome (latest)
-   [ ] Firefox (latest)
-   [ ] Safari (latest)
-   [ ] Edge (latest)

**Expected:** Full functionality in all modern browsers

---

## 📊 Test Results Template

```
Test Date: _____________
Tester: _____________
Browser: _____________
OS: _____________

Feature                  | Status | Notes
-------------------------|--------|-------
Component Panel          | ✅/❌  |
Canvas Drag & Drop       | ✅/❌  |
Properties Panel         | ✅/❌  |
Nested Components        | ✅/❌  |
Component Upload         | ✅/❌  |
HTML Export              | ✅/❌  |
Tailwind Export          | ✅/❌  |
React Export             | ✅/❌  |
Vue Export               | ✅/❌  |
UI/UX                    | ✅/❌  |
Performance              | ✅/❌  |

Critical Issues Found: _____________
Minor Issues Found: _____________
Suggestions: _____________
```

---

## 🚀 Automated Testing (Future)

### Unit Tests to Add

```typescript
// Component rendering
test("renders button with correct props", () => {
	const node: LayoutNode = {
		id: "1",
		component: "button_primary",
		props: { label: "Test", size: "lg" },
	};
	const { getByText } = render(<CanvasNode node={node} />);
	expect(getByText("Test")).toBeInTheDocument();
});

// Code generation
test("generates correct HTML", () => {
	const layout: LayoutNode[] = [
		/* ... */
	];
	const html = generateCode(layout, components, "html");
	expect(html).toContain("<button");
});

// State updates
test("updates component props", () => {
	const { getByLabelText } = render(<PropertiesPanel />);
	const input = getByLabelText("Label");
	fireEvent.change(input, { target: { value: "New Label" } });
	expect(/* layout updated */).toBeTruthy();
});
```

---

## ✅ Pre-Release Checklist

Before marking as production-ready:

-   [ ] All test scenarios pass
-   [ ] No console errors
-   [ ] No console warnings
-   [ ] All exports work correctly
-   [ ] Component upload functional
-   [ ] Nested components work
-   [ ] Properties update correctly
-   [ ] UI is responsive
-   [ ] Performance is acceptable
-   [ ] Edge cases handled
-   [ ] Error messages are clear
-   [ ] Documentation is complete

---

## 📝 Reporting Bugs

When reporting issues, include:

1. **Steps to reproduce**
2. **Expected behavior**
3. **Actual behavior**
4. **Screenshots/video** (if applicable)
5. **Browser and OS**
6. **Console errors** (if any)

---

**Happy Testing! 🎉**
