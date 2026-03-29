"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 transition-all duration-200 cursor-pointer [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-current ",
  {
    variants: {
      variant: {
        default: "bg-rose-500 text-white hover:bg-rose-600 focus-visible:ring-rose-600",
        secondary: "bg-stone-100 text-stone-800 hover:bg-stone-200 focus-visible:ring-stone-400 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700",
        ghost: "bg-transparent text-stone-700 hover:bg-stone-100 focus-visible:ring-stone-400 dark:text-neutral-200 dark:hover:bg-neutral-800",
        destructive: "border border-zinc-100 bg-white text-red-600 hover:bg-zinc-100 focus-visible:ring-red-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-red-400 dark:hover:bg-neutral-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ButtonProps = ComponentPropsWithoutRef<typeof BaseButton> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: ButtonProps) {
  return <BaseButton className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export { buttonVariants };
