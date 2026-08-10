import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-[#e8f3ff] text-[#3182f6] hover:bg-[#d0e5ff]",
        secondary:
          "bg-[#f2f4f6] text-[#4e5968] hover:bg-[#e5e8eb]",
        hot:
          "bg-red-50 text-red-600 border border-red-100",
        new:
          "bg-emerald-50 text-emerald-600 border border-emerald-100",
        recommend:
          "bg-[#e8f3ff] text-[#3182f6] border border-blue-100",
        outline:
          "text-[#4e5968] border border-[#e5e8eb]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
