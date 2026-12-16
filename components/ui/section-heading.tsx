import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-xl font-semibold text-main sm:text-2xl", className)} {...props} />;
}
