
import React from "react";
import { cn } from "@/lib/utils";

interface MigratorCardProps {
  title: string;
  titleBgColor?: string;
  borderColor?: string;
  active?: boolean;
  children: React.ReactNode;
}

const MigratorCard = ({
  title,
  titleBgColor = "bg-gray-100",
  borderColor = "border-gray-200",
  active = true,
  children,
}: MigratorCardProps) => {
  return (
    <div
      className={cn(
        "rounded-lg border p-4 transition-opacity",
        borderColor,
        {
          "opacity-100": active,
          "opacity-50": !active,
        }
      )}
    >
      <div className="mb-4">
        <span className={cn("px-2 py-1 text-white text-sm rounded", titleBgColor)}>
          {title}
        </span>
      </div>
      <div className={cn({ "pointer-events-none": !active })}>
        {children}
      </div>
    </div>
  );
};

export default MigratorCard;
