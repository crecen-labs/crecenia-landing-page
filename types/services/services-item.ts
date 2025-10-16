import { ComponentType, SVGProps } from "react";
import { ServiceDemoType } from "./service-demo-type";

export type ServiceItem = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  action: string;
  number: string;
  demoType: ServiceDemoType;
};