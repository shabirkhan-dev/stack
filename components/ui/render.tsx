import * as React from 'react';

/**
 * Maps the legacy Radix `asChild` prop to a Base UI `render` prop.
 *
 * When `asChild` is set, the single child element becomes the render target and
 * receives all the props the primitive would otherwise apply to its default element.
 * Otherwise the caller-provided `render` prop is passed through untouched.
 */
export function renderFromAsChild<R>(
   asChild: boolean | undefined,
   children: React.ReactNode,
   render: R
): R | React.ReactElement {
   if (asChild) {
      return React.Children.only(children) as React.ReactElement;
   }
   return render;
}
