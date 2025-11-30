"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        // --- Base styles unifiés ---
        "flex h-10 w-full min-w-0 rounded-md bg-background px-3 py-2 text-base md:text-sm",
        "border border-input shadow-xs transition-[color,box-shadow]",

        // --- File input ---
        "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",

        // --- Placeholder & selection ---
        "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",

        // --- Dark mode support ---
        "dark:bg-input/30",

        // --- Accessibility & states ---
        "outline-none ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-offset-2",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",

        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };
