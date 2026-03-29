"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import type { ComponentPropsWithoutRef } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectProps = {
  options: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option",
  disabled,
  className,
}: SelectProps) {
  return (
    <BaseSelect.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue) => onValueChange?.((nextValue as string | null) ?? null)}
      disabled={disabled}
    >
      <BaseSelect.Trigger
        className={cn(
          "flex h-9 w-full items-center justify-between rounded-lg  bg-stone-100 px-3 text-sm text-stone-900 outline-none transition-colors focus-visible:border-rose-500 focus-visible:ring-2 focus-visible:ring-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500",
          className,
        )}
      >
        <BaseSelect.Value className="truncate text-left data-placeholder:text-stone-400 dark:data-placeholder:text-neutral-500 font-medium">
          {value ? options.find(option => option.value === value)?.label : placeholder}
        </BaseSelect.Value>
        <BaseSelect.Icon className="ml-2 text-stone-500 dark:text-neutral-400">
          <ChevronDown className="size-4" aria-hidden="true" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Positioner className="z-50 outline-none">
          <BaseSelect.Popup className="max-h-72 min-w-(--anchor-width) overflow-auto rounded-lg border border-stone-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-700 dark:bg-neutral-900">
            <BaseSelect.ScrollUpArrow className="flex items-center justify-center py-1 text-stone-500 dark:text-neutral-400">
              <ChevronUp className="size-4" aria-hidden="true" />
            </BaseSelect.ScrollUpArrow>
            <BaseSelect.List>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="flex cursor-pointer items-center rounded-md px-2 py-2 text-sm text-stone-800 outline-none data-highlighted:bg-stone-100 data-selected:bg-rose-50 data-selected:text-rose-700 data-disabled:cursor-not-allowed data-disabled:opacity-50 dark:text-neutral-200 dark:data-highlighted:bg-neutral-800 dark:data-selected:bg-neutral-800 dark:data-selected:text-rose-400"
                >
                  <BaseSelect.ItemIndicator className="mr-2 inline-flex text-rose-600 dark:text-rose-400">
                    <Check className="size-4" aria-hidden="true" />
                  </BaseSelect.ItemIndicator>
                  <BaseSelect.ItemText className={'font-medium'}>{option.label}</BaseSelect.ItemText>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
            <BaseSelect.ScrollDownArrow className="flex items-center justify-center py-1 text-stone-500 dark:text-neutral-400">
              <ChevronDown className="size-4" aria-hidden="true" />
            </BaseSelect.ScrollDownArrow>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}

export type SelectTriggerProps = ComponentPropsWithoutRef<typeof BaseSelect.Trigger>;
