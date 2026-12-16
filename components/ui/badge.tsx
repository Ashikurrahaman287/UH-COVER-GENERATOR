import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-md border px-2 py-1 text-xs font-semibold", {
  variants: {
    variant: {
      neutral: "border-border bg-background text-main",
      primary: "border-[#b9d2ea] bg-[#edf5fc] text-primary",
      success: "border-[#bbdfc8] bg-[#effaf3] text-[#166534]",
      warning: "border-[#edcfa7] bg-[#fff8eb] text-[#92400e]",
      error: "border-[#efbbbb] bg-[#fff1f1] text-[#991b1b]",
    },
  },
  defaultVariants: { variant: "neutral" },
});

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
