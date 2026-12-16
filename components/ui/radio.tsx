import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Radio({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="radio"
      className={cn("size-5 border-border text-primary accent-[#0756A5] focus:ring-2 focus:ring-primary focus:ring-offset-2", className)}
      {...props}
    />
  );
}
