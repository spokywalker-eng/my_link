import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#3182f6] text-white hover:bg-[#1b64da] shadow-sm shadow-blue-500/20",
        secondary:
          "bg-[#f2f4f6] text-[#333d4b] hover:bg-[#e5e8eb] hover:text-[#191f28]",
        outline:
          "border border-[#e5e8eb] bg-white text-[#333d4b] hover:bg-[#f9fafb] hover:text-[#191f28]",
        ghost:
          "text-[#4e5968] hover:bg-[#f2f4f6] hover:text-[#191f28]",
        icon:
          "h-9 w-9 p-0 rounded-full bg-[#f2f4f6] text-[#4e5968] hover:bg-[#e5e8eb] hover:text-[#191f28] hover:scale-105",
      },
      size: {
        default: "h-12 px-5 py-2.5 text-[0.95rem]",
        sm: "h-9 px-3.5 text-xs rounded-lg",
        lg: "h-14 px-8 text-base rounded-2xl",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
