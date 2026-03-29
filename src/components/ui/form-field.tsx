"use client";

import { Field } from "@base-ui/react/field";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

type FormFieldProps = {
  label: ReactNode;
  children: ReactNode;
  error?: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function FormField({
  label,
  children,
  error,
  description,
  className,
}: FormFieldProps) {
  return (
    <Field.Root className={cn("space-y-1", className)}>
      <Label>{label}</Label>
      {children}
      {description ? (
        <Field.Description className="text-xs text-gray-500 dark:text-neutral-500">{description}</Field.Description>
      ) : null}
      {error ? (
        <p className="text-xs text-red-600 dark:text-red-400" role="alert" aria-live="polite">
          {error}
        </p>
      ) : null}
    </Field.Root>
  );
}
