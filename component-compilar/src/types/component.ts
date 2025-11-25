export interface PropConfig {
  type: "string" | "number" | "boolean" | "array" | "object";
  default: any;
  enum?: string[];
}

export type SectionType =
  | "navigation"
  | "hero"
  | "about"
  | "services"
  | "features"
  | "testimonials"
  | "cta"
  | "contact"
  | "footer";

export interface SectionComponent {
  id: string;
  name: string;
  type: SectionType;
  description: string;
  props: Record<string, PropConfig>;
  templates: {
    html: string;
    tailwind: string;
    react: string;
    vue: string;
  };
  thumbnail?: string;
  preview?: string; // Preview image URL
}
