/**
 * SAMPLE 2 — Material Design, classNames.  → window.MaterialClassNames
 *
 * Button override that spreads the classes ThoughtSpot passes
 * (`state.classNames`) — so ThoughtSpot's hover / focus / active / disabled /
 * selected / size CSS is kept — then adds your own classes after them.
 * Colours come from the same `--ts-var-button-*` theme as the CSS sample; your
 * classes add what vars cannot (letter-spacing, transition, focus ring).
 *
 * Needs a host that sends `state.classNames` (radiant `getButtonClassNames`).
 */
import { defineBundle } from '../define-bundle';
import type { TypographyStyles } from '../typography-styles';
import { injectStyle } from '../radiant-theme';
import { MATERIAL_THEME } from './material-css';

const MATERIAL_EXTRA_CSS = `
.md-ts-button { letter-spacing: 0.1px; transition: background-color 150ms ease, box-shadow 150ms ease; }
.md-ts-button:hover:not(:disabled) { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3); }
.md-ts-button:focus-visible { outline: 3px solid #6750a4; outline-offset: 2px; }
.md-ts-button-text { font-family: Roboto, system-ui, sans-serif; }
`;

// Material 3 type scale (headline/title are regular/medium weight, Roboto).
export const MATERIAL_TYPOGRAPHY_STYLES: TypographyStyles = {
    base: { fontFamily: 'Roboto, system-ui, sans-serif' },
    variants: {
        hero: { fontSize: '36px', fontWeight: 400 },
        h1: { fontSize: '32px', fontWeight: 400 },
        h2: { fontSize: '24px', fontWeight: 400 },
        h3: { fontSize: '22px', fontWeight: 400 },
        'modal-title': { fontSize: '22px', fontWeight: 400 },
        'page-title': { fontSize: '24px', fontWeight: 400 },
        'section-label': { fontSize: '16px', fontWeight: 500 },
        'content-label': { fontSize: '14px', fontWeight: 500 },
        caption: { fontSize: '12px', letterSpacing: '0.4px' },
        overline: { fontSize: '11px', fontWeight: 500, letterSpacing: '0.5px' },
    },
    colors: {
        base: { color: '#1d1b20' },
        gray: { color: '#1d1b20' },
        grayLight: { color: '#49454f' },
        accent: { color: '#6750a4' },
    },
};

const bundle = defineBundle({
    mode: 'classNames',
    theme: MATERIAL_THEME,
    classNames: { button: 'md-ts-button', text: 'md-ts-button-text' },
    typographyStyles: MATERIAL_TYPOGRAPHY_STYLES,
    typographyClassName: 'md-ts-text',
    registerSlots: () => undefined, // not used in 'classNames' mode
});

export default {
    ...bundle,
    register: (...args: Parameters<typeof bundle.register>) => {
        injectStyle('byod-material-classnames', MATERIAL_EXTRA_CSS);
        return bundle.register(...args);
    },
};
