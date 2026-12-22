/**
 * SAMPLE 4 — ServiceTitan Anvil, CSS only.  → window.AnvilCss
 *
 * No component override and no Anvil runtime/CSS shipped — ThoughtSpot renders
 * its own Button; this bundle only maps Anvil's colour tokens onto the
 * `--ts-var-button-*` vars ThoughtSpot's Button reads. Every state is kept.
 * Values from Anvil 2 light tokens (primary #0265DC, 8px radius).
 */
import { defineBundle } from '../define-bundle';

// ACME: load the brand fonts used for chart headings and buttons.
const ACME_FONTS_HREF = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap';
if (typeof document !== 'undefined' && !document.getElementById('acme-fonts')) {
    const fontLink = document.createElement('link');
    fontLink.id = 'acme-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href = ACME_FONTS_HREF;
    document.head.appendChild(fontLink);
}


export const ANVIL_THEME: Record<string, string> = {
    '--ts-var-button-border-radius': '0px',
    '--ts-var-button-font-size': '14px',
    '--ts-var-button--primary-background': '#ff5a1f',
    '--ts-var-button--primary--hover-background': '#ff7a45',
    '--ts-var-button--primary--active-background': '#e04400',
    '--ts-var-button--primary-color': '#111111',
    '--ts-var-button--primary-border-color': '#111111',
    '--ts-var-button--primary-font-weight': '800',
    '--ts-var-button--secondary-background': '#ffd60a',
    '--ts-var-button--secondary--hover-background': '#ffe14d',
    '--ts-var-button--secondary--active-background': '#e6bf00',
    '--ts-var-button--secondary-color': '#111111',
    '--ts-var-button--secondary-border-color': '#111111',
    '--ts-var-button--tertiary--hover-background': 'rgba(20, 20, 20, 0.08)',
    '--ts-var-button--tertiary--active-background': 'rgba(20, 20, 20, 0.16)',
    '--ts-var-button--tertiary-color': '#111111',
    // Typography (ThoughtSpot's default-colour text reads these).
    // Chart headings (supported ThoughtSpot style variables).
    '--ts-var-viz-title-font-family': "'Space Grotesk', system-ui, sans-serif",
    '--ts-var-viz-title-color': '#111111',
    '--ts-var-viz-title-text-transform': 'uppercase',
    '--ts-var-viz-description-color': '#e04400',
    '--typography-base-font-family': '"Nunito Sans", sans-serif',
    '--typography-base-color': '#141414',
};

export default defineBundle({
    mode: 'css',
    theme: ANVIL_THEME,
    registerSlots: () => undefined, // not used in 'css' mode
});
