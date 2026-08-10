"use client";

import { LinkItem } from "@/types/link";
import { Badge } from "@/components/ui/badge";

interface LinkCardProps {
  item: LinkItem;
  onClick: (e: React.MouseEvent, item: LinkItem) => void;
}

export function LinkCard({ item, onClick }: LinkCardProps) {
  const getBadgeVariant = (badge: string) => {
    if (badge === "HOT") return "hot";
    if (badge === "NEW") return "new";
    return "recommend";
  };

  return (
    <a
      href={item.url}
      onClick={(e) => onClick(e, item)}
      rel={item.isExternal ? "noopener noreferrer" : undefined}
      className="group block text-none decoration-none"
    >
      <div className="flex items-center justify-between p-3.5 bg-[#f9fafb] border border-[#e5e8eb] rounded-2xl transition-all duration-200 group-hover:bg-white group-hover:border-[#3182f6] group-hover:shadow-md group-hover:shadow-blue-500/5 group-hover:-translate-y-0.5 group-active:translate-y-0 group-active:scale-[0.99]">
        {/* Left Section: Icon & Info */}
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#e5e8eb] text-xl shadow-2xs">
            {item.icon}
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-bold text-[#191f28]">
                {item.title}
              </span>
              {item.badge && (
                <Badge
                  variant={getBadgeVariant(item.badge)}
                  className="text-[0.65rem] px-1.5 py-0"
                >
                  {item.badge}
                </Badge>
              )}
            </div>
            <p className="mt-0.5 line-clamp-2 text-xs text-[#6b7684] leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>

        {/* Right Section: Action Badge & Chevron */}
        <div className="ml-2.5 flex shrink-0 items-center gap-1">
          <span className="rounded-full bg-[#e8f3ff] px-2.5 py-1 text-xs font-semibold text-[#3182f6]">
            {item.actionText}
          </span>
          <span className="text-xs text-[#b0b8c1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#3182f6]">
            ›
          </span>
        </div>
      </div>
    </a>
  );
}
