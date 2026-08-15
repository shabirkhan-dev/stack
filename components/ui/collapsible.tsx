'use client';

import * as React from 'react';
import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';

import { renderFromAsChild } from '@/components/ui/render';

function Collapsible({
   asChild,
   render,
   children,
   ...props
}: CollapsiblePrimitive.Root.Props & { asChild?: boolean }) {
   return (
      <CollapsiblePrimitive.Root
         data-slot="collapsible"
         render={renderFromAsChild(asChild, children, render)}
         {...props}
      >
         {asChild ? null : children}
      </CollapsiblePrimitive.Root>
   );
}

function CollapsibleTrigger({
   asChild,
   render,
   children,
   ...props
}: CollapsiblePrimitive.Trigger.Props & { asChild?: boolean }) {
   return (
      <CollapsiblePrimitive.Trigger
         data-slot="collapsible-trigger"
         render={renderFromAsChild(asChild, children, render)}
         {...props}
      >
         {asChild ? null : children}
      </CollapsiblePrimitive.Trigger>
   );
}

function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
   return <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />;
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
