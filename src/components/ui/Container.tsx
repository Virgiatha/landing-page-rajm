import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

// 1264px box minus 2 x 32px padding gives the 1200px content column at 1440px.
export function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return <Tag className={cn("mx-auto w-full max-w-[1264px] px-5 sm:px-8", className)}>{children}</Tag>;
}
