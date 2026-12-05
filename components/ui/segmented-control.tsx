"use client"

import { cn } from "@/lib/utils"

function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  disabled = false,
  className,
}: {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  disabled?: boolean
  className?: string
}) {
  return (
    <div data-slot="segmented-control" role="radiogroup" className={cn("flex rounded-md border p-0.5", className)}>
      {options.map((option) => {
        const selected = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex-1 rounded-sm py-1.5 text-sm font-medium transition-colors pointer-coarse:py-3",
              selected ? "bg-foreground text-background" : "text-muted-foreground",
              disabled && !selected && "opacity-40",
              !disabled && !selected && "hover:bg-muted",
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export { SegmentedControl }
