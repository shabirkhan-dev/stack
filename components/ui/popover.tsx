'use client';

import * as React from 'react';
import { Popover as PopoverPrimitive } from '@base-ui/react/popover';

import { cn } from '@/lib/utils';
import { renderFromAsChild } from '@/components/ui/render';

const PopoverAnchorContext = React.createContext<{
   anchor: HTMLElement | null;
   setAnchor: (element: HTMLElement | null) => void;
}>({
   anchor: null,
   setAnchor: () => {},
});

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
   const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);

   const contextValue = React.useMemo(() => ({ anchor, setAnchor }), [anchor]);

   return (
      <PopoverAnchorContext.Provider value={contextValue}>
         <PopoverPrimitive.Root data-slot="popover" {...props} />
      </PopoverAnchorContext.Provider>
   );
}

function PopoverTrigger({
   asChild,
   render,
   children,
   ...props
}: PopoverPrimitive.Trigger.Props & { asChild?: boolean }) {
   return (
      <PopoverPrimitive.Trigger
         data-slot="popover-trigger"
         render={renderFromAsChild(asChild, children, render)}
         {...props}
      >
         {asChild ? null : children}
      </PopoverPrimitive.Trigger>
   );
}

function PopoverContent({
   className,
   align = 'center',
   alignOffset = 0,
   side = 'bottom',
   sideOffset = 4,
   ...props
}: PopoverPrimitive.Popup.Props &
   Pick<
      PopoverPrimitive.Positioner.Props,
      'align' | 'alignOffset' | 'side' | 'sideOffset'
   >) {
   const { anchor } = React.useContext(PopoverAnchorContext);

   return (
      <PopoverPrimitive.Portal>
         <PopoverPrimitive.Positioner
            anchor={anchor ?? undefined}
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            className="isolate z-50"
         >
            <PopoverPrimitive.Popup
               data-slot="popover-content"
               className={cn(
                  'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-side="bottom":slide-in-from-top-2 data-side="left":slide-in-from-right-2 data-side="right":slide-in-from-left-2 data-side="top":slide-in-from-bottom-2 z-50 w-72 origin-(--transform-origin) rounded-md border p-4 shadow-md outline-hidden',
                  className
               )}
               {...props}
            />
         </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
   );
}

function PopoverAnchor({ className, ...props }: React.ComponentProps<'span'>) {
   const { setAnchor } = React.useContext(PopoverAnchorContext);

   const ref = React.useCallback(
      (node: HTMLSpanElement | null) => {
         setAnchor(node);
      },
      [setAnchor]
   );

   return <span ref={ref} data-slot="popover-anchor" className={className} {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
