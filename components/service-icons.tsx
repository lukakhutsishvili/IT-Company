"use client";

import {
  CloudUpload,
  Headphones,
  Network,
  Server,
  Shield,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import type { ServiceVisualIcon } from "@/data/servicesData";

const iconById: Record<ServiceVisualIcon, LucideIcon> = {
  server: Server,
  network: Network,
  shield: Shield,
  "shopping-cart": ShoppingCart,
  headset: Headphones,
  "cloud-upload": CloudUpload,
};

export function ServiceGlyph({
  icon,
  className,
  strokeWidth = 1.75,
}: {
  icon: ServiceVisualIcon;
  className?: string;
  strokeWidth?: number;
}) {
  const I = iconById[icon];
  return <I className={className} strokeWidth={strokeWidth} aria-hidden />;
}
