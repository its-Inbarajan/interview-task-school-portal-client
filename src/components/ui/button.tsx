import React from "react";
import { cn } from "../../utils/helper";
import Loading from "./loading";

export default function Button({
  className,
  children,
  loading,
  ...props
}: React.ComponentProps<"button"> & { loading?: boolean }) {
  return (
    <button
      className={cn("w-full rounded-md", className)}
      disabled={loading}
      {...props}
    >
      {!loading ? (
        <>{children}</>
      ) : (
        <div className={"inline-block"}>
          <Loading className="size-5" />
        </div>
      )}
    </button>
  );
}
