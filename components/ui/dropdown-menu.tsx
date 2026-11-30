"use client"

// shadcn's DropdownMenu API on top of @ui-sdk/react/menu (the other
// components/ui wrappers still use Base UI). Keeps the shadcn export names and
// the Base UI-style props the call sites use (onClick on items, closeOnClick
// on radio items, variant="destructive"), mapping them to ui-sdk's onSelect,
// closeOnSelect and destructive. Item state is styled with data-highlighted,
// not :focus.

import * as React from "react"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@ui-sdk/react/menu"

import { cn } from "@/lib/utils"
import { ChevronRightIcon, CheckIcon } from "lucide-react"

const itemBase =
  "relative flex cursor-default items-center gap-1.5 rounded-md text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

const contentBase =
  "z-50 max-h-(--available-height) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-ending-style:animate-out data-ending-style:fade-out-0 data-ending-style:zoom-out-95"

function DropdownMenu(props: React.ComponentProps<typeof Menu>) {
  return <Menu {...props} />
}

// ui-sdk renders popups in the top layer, so there's no portal part.
function DropdownMenuPortal({ children }: { children?: React.ReactNode }) {
  return <>{children}</>
}

function DropdownMenuTrigger(props: React.ComponentProps<typeof MenuTrigger>) {
  return <MenuTrigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  align = "start",
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}: React.ComponentProps<typeof MenuContent>) {
  return (
    <MenuContent
      data-slot="dropdown-menu-content"
      align={align}
      side={side}
      sideOffset={sideOffset}
      className={cn(contentBase, className)}
      {...props}
    />
  )
}

function DropdownMenuGroup(props: React.ComponentProps<typeof MenuGroup>) {
  return <MenuGroup data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenuGroupLabel> & { inset?: boolean }) {
  return (
    <MenuGroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7", className)}
      {...props}
    />
  )
}

type ItemProps = Omit<React.ComponentProps<typeof MenuItem>, "onClick"> & {
  inset?: boolean
  variant?: "default" | "destructive"
  /** Base UI-style alias: runs on pointer *and* keyboard selection. */
  onClick?: () => void
}

function DropdownMenuItem({ className, inset, variant = "default", onClick, onSelect, ...props }: ItemProps) {
  return (
    <MenuItem
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      destructive={variant === "destructive"}
      onSelect={onSelect ?? (onClick ? () => onClick() : undefined)}
      className={cn(
        itemBase,
        "group/dropdown-menu-item px-1.5 py-1 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive dark:data-[variant=destructive]:data-highlighted:bg-destructive/20 data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub(props: React.ComponentProps<typeof MenuSub>) {
  return <MenuSub {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MenuSubTrigger>, "children"> & { inset?: boolean; children?: React.ReactNode }) {
  return (
    <MenuSubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(itemBase, "px-1.5 py-1 data-open:bg-accent data-open:text-accent-foreground", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenuSubTrigger>
  )
}

function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<typeof MenuSubContent>) {
  return (
    <MenuSubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(contentBase, "w-auto min-w-[96px] shadow-lg", className)}
      {...props}
    />
  )
}

function Indicator() {
  return (
    <span className="pointer-events-none absolute right-2 flex items-center justify-center">
      <MenuItemIndicator>
        <CheckIcon />
      </MenuItemIndicator>
    </span>
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  inset,
  ...props
}: Omit<React.ComponentProps<typeof MenuCheckboxItem>, "children"> & { inset?: boolean; children?: React.ReactNode }) {
  return (
    <MenuCheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(itemBase, "py-1 pr-8 pl-1.5", className)}
      {...props}
    >
      <Indicator />
      {children}
    </MenuCheckboxItem>
  )
}

function DropdownMenuRadioGroup(props: React.ComponentProps<typeof MenuRadioGroup>) {
  return <MenuRadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  closeOnClick,
  closeOnSelect,
  ...props
}: Omit<React.ComponentProps<typeof MenuRadioItem>, "children"> & { inset?: boolean; closeOnClick?: boolean; children?: React.ReactNode }) {
  return (
    <MenuRadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      closeOnSelect={closeOnSelect ?? closeOnClick}
      className={cn(itemBase, "py-1 pr-8 pl-1.5", className)}
      {...props}
    >
      <Indicator />
      {children}
    </MenuRadioItem>
  )
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator data-slot="dropdown-menu-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
