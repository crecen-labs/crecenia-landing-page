import type { ComponentType, SVGProps } from "react";

export type Highlight = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};
