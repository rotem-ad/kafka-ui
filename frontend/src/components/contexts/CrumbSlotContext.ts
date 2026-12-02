import { createContext } from 'react';

// Top bar element that page headings render their breadcrumb into; null = render it in the page.
export const CrumbSlotContext = createContext<HTMLElement | null>(null);
