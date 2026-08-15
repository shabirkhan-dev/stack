'use client';

import * as React from 'react';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

function Select<Value extends string = string>({
   value,
   defaultValue,
   onValueChange,
   ...props
}: Omit<SelectPrimitive.Root.Props<string, false>, 'value' | 'defaultValue' | 'onValueChange'> & {
   value?: Value;
   defaultValue?: Value;
   onValueChange?: (value: Value) => void;
}) {
   return (
      <SelectPrimitive.Root
         data-slot="select"
         value={value}
         defaultValue={defaultValue}
         onValueChange={(next) => onValueChange?.(next as Value)}
         {...props}
      />
   );
}

function SelectGroup({ ...props }: SelectPrimitive.Group.Props) {
   return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ ...props }: SelectPrimitive.Value.Props) {
   return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
   className,
   children,
   ...props
}: SelectPrimitive.Trigger.Props) {
   return (
      <SelectPrimitive.Trigger
         data-slot="select-trigger"
         className={cn(
            "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex h-9 w-full items-center justify-between rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            className
         )}
         {...props}
      >
         {children}
         <SelectPrimitive.Icon className="pointer-events-none">
            <ChevronDownIcon className="size-4 opacity-50" />
         </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
   );
}

function SelectContent({
   className,
   children,
   side = 'bottom',
   sideOffset = 4,
   align = 'center',
   alignOffset = 0,
   alignItemWithTrigger = true,
   ...props
}: SelectPrimitive.Popup.Props &
   Pick<
      SelectPrimitive.Positioner.Props,
      'align' | 'alignOffset' | 'side' | 'sideOffset' | 'alignItemWithTrigger'
   >) {
   return (
      <SelectPrimitive.Portal>
         <SelectPrimitive.Positioner
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignOffset={alignOffset}
            alignItemWithTrigger={alignItemWithTrigger}
            className="isolate z-50"
         >
            <SelectPrimitive.Popup
               data-slot="select-content"
               className={cn(
                  'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-side="bottom":slide-in-from-top-2 data-side="left":slide-in-from-right-2 data-side="right":slide-in-from-left-2 data-side="top":slide-in-from-bottom-2 relative z-50 max-h-96 min-w-[max(8rem,var(--anchor-width))] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md p-1',
                  className
               )}
               {...props}
            >
               <SelectScrollUpButton />
               <SelectPrimitive.List>{children}</SelectPrimitive.List>
               <SelectScrollDownButton />
            </SelectPrimitive.Popup>
         </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
   );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
   return (
      <SelectPrimitive.GroupLabel
         data-slot="select-label"
         className={cn('px-2 py-1.5 text-sm font-medium', className)}
         {...props}
      />
   );
}

function SelectItem({
   className,
   children,
   ...props
}: SelectPrimitive.Item.Props) {
   return (
      <SelectPrimitive.Item
         data-slot="select-item"
         className={cn(
            "data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
            className
         )}
         {...props}
      >
         <span className="absolute right-2 flex size-3.5 items-center justify-center">
            <SelectPrimitive.ItemIndicator>
               <CheckIcon className="size-4" />
            </SelectPrimitive.ItemIndicator>
         </span>
         <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      </SelectPrimitive.Item>
   );
}

function SelectSeparator({
   className,
   ...props
}: SelectPrimitive.Separator.Props) {
   return (
      <SelectPrimitive.Separator
         data-slot="select-separator"
         className={cn('bg-border pointer-events-none -mx-1 my-1 h-px', className)}
         {...props}
      />
   );
}

function SelectScrollUpButton({
   className,
   ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
   return (
      <SelectPrimitive.ScrollUpArrow
         data-slot="select-scroll-up-button"
         className={cn('bg-popover z-10 sticky top-0 flex w-full cursor-default items-center justify-center py-1', className)}
         {...props}
      >
         <ChevronUpIcon className="size-4" />
      </SelectPrimitive.ScrollUpArrow>
   );
}

function SelectScrollDownButton({
   className,
   ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
   return (
      <SelectPrimitive.ScrollDownArrow
         data-slot="select-scroll-down-button"
         className={cn('bg-popover z-10 sticky bottom-0 flex w-full cursor-default items-center justify-center py-1', className)}
         {...props}
      >
         <ChevronDownIcon className="size-4" />
      </SelectPrimitive.ScrollDownArrow>
   );
}

export {
   Select,
   SelectContent,
   SelectGroup,
   SelectItem,
   SelectLabel,
   SelectScrollDownButton,
   SelectScrollUpButton,
   SelectSeparator,
   SelectTrigger,
   SelectValue,
};
