/**
 * SAMPLE 5 — ServiceTitan Anvil, classNames.  → window.AnvilClassNames
 *
 * Button override that keeps ThoughtSpot's markup classes and layers your look
 * on top. Describe the look per state below; the CSS (selectors, specificity,
 * !important, label colour) is generated — see src/button-styles.ts.
 * No Anvil runtime is bundled.
 *
 * Needs a host that sends `state.classNames` (radiant `getButtonClassNames`).
 */
import type { ButtonStyles } from '../button-styles';
import { defineBundle } from '../define-bundle';
import type { TypographyStyles } from '../typography-styles';
import { ANVIL_THEME } from './anvil-css';

// Exact values from @servicetitan/anvil2 2.9.6 dist/Button.css.
// ThoughtSpot primary → Anvil primary, secondary → secondary, tertiary → ghost.
// px, not rem: ThoughtSpot's root font-size is 14px, Anvil's rem assumes 16px.
// Sizes: ThoughtSpot m (32px) → Anvil small (32px); s → Anvil xsmall (28px); xs keeps 20px.
export const ANVIL_BUTTON_STYLES: ButtonStyles = {
    base: {
        fontFamily: '"Nunito Sans", sans-serif',
        fontWeight: 800,
        borderRadius: '0px',
        border: '2px solid #111111',
        minWidth: '40px',
        gap: '0.5em',
        boxShadow: '3px 3px 0 #111111',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        transition:
            'outline 200ms cubic-bezier(0, 0, 0.4, 1), background-color 200ms cubic-bezier(0, 0, 0.4, 1)',
    },
    primary: {
        background: '#ff5a1f',
        color: '#111111',
        hover: { background: '#ff7a45', color: '#111111' },
        active: { background: '#e04400', color: '#111111' },
    },
    secondary: {
        background: '#ffd60a',
        color: '#111111',
        hover: { background: '#ffe14d', color: '#111111' },
        active: { background: '#e6bf00', color: '#111111' },
    },
    tertiary: {
        // Anvil "ghost"
        background: '#ffffff',
        color: '#111111',
        hover: { background: 'rgba(20, 20, 20, 0.0784)', color: '#141414' },
        active: { background: 'rgba(20, 20, 20, 0.1608)', color: '#141414' },
    },
    // Anvil icon button: square (width = height), icon centred.
    iconOnly: {
        minWidth: 'auto',
        width: 'auto',
        aspectRatio: '1 / 1',
        padding: '0',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0px',
    },
    // Anvil toggle button, pressed.
    selected: {
        background: '#ffffff',
        color: '#0265DC',
        borderColor: 'currentColor',
        hover: { color: '#004491', background: 'rgba(2, 101, 220, 0.102)' },
        active: { color: '#004491' },
    },
    focus: { outline: '2px solid #0265DC', outlineOffset: '2px' },
    disabled: {
        opacity: 0.6,
        cursor: 'not-allowed',
        color: '#737475',
        background: '#f7f7f7',
        borderColor: 'transparent',
    },
    sizes: {
        m: { fontSize: '14px', lineHeight: '16px', height: '32px', paddingInline: '12px' },
        s: { fontSize: '12px', lineHeight: '16px', height: '28px', paddingInline: '8px' },
        // Anvil has no 20px size; keep ThoughtSpot's xs box (tight slots hard-code it).
        xs: { fontSize: '12px', lineHeight: '16px' },
    },
};

// Anvil 2.9.6 Text.css: headline (Sofia Pro, 700) xlarge 32 / large 24 /
// medium 20 / small 16px; eyebrow 12px/600 uppercase; body Nunito Sans.
// Mapping matches anvil-design-system.tsx TEXT_BY_VARIATION. ThoughtSpot's
// line-heights are kept (no reflow). px, not rem (TS root is 14px).
const ANVIL_HEADLINE = {
    fontFamily: '"Sofia Pro", SofiaPro, "Nunito Sans", sans-serif',
    fontWeight: 700,
};
export const ANVIL_TYPOGRAPHY_STYLES: TypographyStyles = {
    base: { fontFamily: '"Nunito Sans", sans-serif' },
    variants: {
        hero: { ...ANVIL_HEADLINE, fontSize: '32px', letterSpacing: '-0.0075em' },
        h1: { ...ANVIL_HEADLINE, fontSize: '24px', letterSpacing: '-0.005em' },
        h2: { ...ANVIL_HEADLINE, fontSize: '20px', letterSpacing: '-0.0025em' },
        h3: { ...ANVIL_HEADLINE, fontSize: '16px' },
        'modal-title': { ...ANVIL_HEADLINE, fontSize: '16px' },
        overline: {
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
        },
    },
    colors: {
        base: { color: '#141414' },
        gray: { color: '#141414' },
        grayLight: { color: '#737475' },
        accent: { color: '#0265DC' },
    },
};

export default defineBundle({
    mode: 'classNames',
    theme: ANVIL_THEME,
    buttonStyles: ANVIL_BUTTON_STYLES,
    typographyStyles: ANVIL_TYPOGRAPHY_STYLES,
    registerSlots: () => undefined, // not used in 'classNames' mode
});
