"use client";

import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps {
  icon: string;
  label: string;
  count: number;
}

export function SectionHeader({ icon, label, count }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between px-1 pb-2.5 border-b border-[#f2f4f6] mb-2.5">
      <div className="flex items-center gap-1.5 text-sm font-bold text-[#191f28]">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <Badge variant="default" className="text-[0.7rem] px-2 py-0.5">
        {count}
      </Badge>
    </div>
  );
}
