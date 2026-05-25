"use client";

import * as React from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface CheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function Checkbox({
  checked,
  onCheckedChange,
  className,
  ...props
}: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "flex h-5 w-5 items-center justify-center rounded border border-zinc-300 bg-white text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400",
        checked ? "border-zinc-900 bg-zinc-900" : "hover:border-zinc-400",
        className
      )}
      {...props}
    >
      <Check className={cn("h-3.5 w-3.5", checked ? "opacity-100" : "opacity-0")} />
    </button>
  );
}
