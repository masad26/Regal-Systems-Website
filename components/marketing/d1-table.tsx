// Shared class strings for tables that become stacked cards below `md`.
// Each <td> needs a `data-label`; on mobile it renders as the card's field label.

export const stackTable =
  "w-full border-collapse overflow-hidden rounded-md text-[0.95rem] max-md:block md:border md:border-border md:bg-surface md:shadow-sm";

export const stackThead = "max-md:sr-only";

export const stackRow =
  "max-md:mb-4 max-md:block max-md:rounded-md max-md:border max-md:border-border max-md:bg-surface max-md:p-4 max-md:shadow-sm md:border-t md:border-border";

export const stackCell =
  "align-top leading-relaxed max-md:block max-md:py-1.5 max-md:before:mb-0.5 max-md:before:block max-md:before:font-mono max-md:before:text-[0.7rem] max-md:before:font-semibold max-md:before:tracking-[0.08em] max-md:before:text-gold-text max-md:before:uppercase max-md:before:content-[attr(data-label)] md:px-5 md:py-4";
