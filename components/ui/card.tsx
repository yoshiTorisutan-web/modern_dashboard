"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ────────────────────────────────────────────────
   CARD (fusion + styles modernes + spacing cohérent)
────────────────────────────────────────────────── */
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card"
    className={cn(
      "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border shadow-sm",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

/* ────────────────────────────────────────────────
   HEADER (fusion du layout + padding + container)
────────────────────────────────────────────────── */
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-header"
    className={cn(
      "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 pt-6 has-[data-slot=card-action]:grid-cols-[1fr_auto]",
      className
    )}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

/* ────────────────────────────────────────────────
   TITLE
────────────────────────────────────────────────── */
const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-title"
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

/* ────────────────────────────────────────────────
   DESCRIPTION
────────────────────────────────────────────────── */
const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-description"
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

/* ────────────────────────────────────────────────
   ACTION (nouveau + utile pour icônes/actions à droite)
────────────────────────────────────────────────── */
const CardAction = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-action"
    className={cn(
      "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
      className
    )}
    {...props}
  />
));
CardAction.displayName = "CardAction";

/* ────────────────────────────────────────────────
   CONTENT
────────────────────────────────────────────────── */
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-content"
    className={cn("px-6 pt-0", className)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

/* ────────────────────────────────────────────────
   FOOTER
────────────────────────────────────────────────── */
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="card-footer"
    className={cn("flex items-center px-6 pb-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

/* ──────────────────────────────────────────────── */
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
