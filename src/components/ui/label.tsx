"use client";

import { Field } from "@base-ui/react/field";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type LabelProps = ComponentPropsWithoutRef<typeof Field.Label>;

export function Label({ className, ...props }: LabelProps) {
  return (
    <Field.Label
      className={cn("mb-1 block text-sm font-medium text-gray-700 dark:text-neutral-300", className)}
      {...props}
    />
  );
}
