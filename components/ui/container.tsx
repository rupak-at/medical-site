import type { ComponentProps } from "react";

/** Centres content at the page width with fluid side gutters. */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-page px-gutter ${className}`.trim()} {...props} />;
}
