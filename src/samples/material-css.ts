/**
 * SAMPLE 1 — Material Design, CSS only.  → window.MaterialCss
 *
 * No component override. ThoughtSpot renders its own Button and Typography; this
 * bundle only sets the `--ts-var-button-*` / `--typography-base-*` vars they read, so every
 * state (hover, focus, active, disabled, selected, icon/text margins) is kept.
 * Material 3 baseline tokens (purple primary, pill shape).
 */
import { defineBundle } from '../define-bundle';

// ACME: load the brand fonts used for chart headings and buttons.
const ACME_FONTS_HREF = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Slab:wght@600;700&display=swap';
if (typeof document !== 'undefined' && !document.getElementById('acme-fonts')) {
    const fontLink = document.createElement('link');
    fontLink.id = 'acme-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href = ACME_FONTS_HREF;
    document.head.appendChild(fontLink);
}


export const MATERIAL_THEME: Record<string, string> = {
    '--ts-var-button-border-radius': '999px',
    '--ts-var-button-font-size': '14px',
    '--ts-var-button--primary-background': '#6a1b9a',
    '--ts-var-button--primary--hover-background': '#7b2cb0',
    '--ts-var-button--primary--active-background': '#4a0072',
    '--ts-var-button--primary-color': '#ffffff',
    '--ts-var-button--primary-border-color': '#6a1b9a',
    '--ts-var-button--primary-font-weight': '500',
    '--ts-var-button--secondary-background': '#ead1ff',
    '--ts-var-button--secondary--hover-background': '#dcb8ff',
    '--ts-var-button--secondary--active-background': '#cfa0ff',
    '--ts-var-button--secondary-color': '#4a0072',
    '--ts-var-button--secondary-border-color': '#ead1ff',
    '--ts-var-button--tertiary--hover-background': '#f3edf7',
    '--ts-var-button--tertiary--active-background': '#e8def8',
    '--ts-var-button--tertiary-color': '#6a1b9a',
    // Chart headings (supported ThoughtSpot style variables).
    '--ts-var-viz-title-font-family': "'Roboto Slab', Georgia, serif",
    '--ts-var-viz-title-color': '#6a1b9a',
    '--ts-var-viz-description-color': '#4a0072',
    // Typography (ThoughtSpot's default-colour text reads these).
    '--typography-base-font-family': 'Roboto, system-ui, sans-serif',
    '--typography-base-color': '#1d1b20',
};

export default defineBundle({
    mode: 'css',
    theme: MATERIAL_THEME,
    registerSlots: () => undefined, // not used in 'css' mode
});
