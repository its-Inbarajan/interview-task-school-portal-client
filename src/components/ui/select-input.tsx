import React from "react";
import { cn } from "../../utils/helper";

export const Select = ({
  className,
  children,
  ...props
}: React.ComponentProps<"select">) => {
  return (
    <select
      className={cn(
        "placeholder:text-muted-foreground dark:bg-white dark:text-black dark:placeholder:text-black flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
};
