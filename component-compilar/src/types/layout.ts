export interface PageSection {
  id: string;
  componentId: string; // Reference to SectionComponent
  props: Record<string, any>;
  order: number; // Position in the page (0, 1, 2, ...)
}
