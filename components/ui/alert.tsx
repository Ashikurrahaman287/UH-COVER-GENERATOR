import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva("rounded-md border px-4 py-3 text-sm", {
  variants: {
    variant: {
      neutral: "border-border bg-surface text-main",
      info: "border-[#b9d2ea] bg-[#edf5fc] text-primary",
      success: "border-[#bbdfc8] bg-[#effaf3] text-[#166534]",
      warning: "border-[#edcfa7] bg-[#fff8eb] text-[#92400e]",
      error: "border-[#efbbbb] bg-[#fff1f1] text-[#991b1b]",
    },
  },
  defaultVariants: { variant: "neutral" },
});

export type AlertProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>;

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div role="status" className={cn(alertVariants({ variant }), className)} {...props} />;
}
