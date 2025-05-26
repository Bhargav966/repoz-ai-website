
import { LucideIcon } from "lucide-react";

export interface MenuItem {
  subChildren: MenuItem[];
  
  title: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
  children?: MenuItem[];
  imageSrc?: string;
}

export interface NavigationProps {
  activeDropdown: string | null;
  handleMouseEnter: (title: string) => void;
  handleMouseLeave: () => void;
}
