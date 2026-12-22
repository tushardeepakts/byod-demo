/**
 * SAMPLE 3 — Material Design, code override.  → window.MaterialCode
 *
 * Material 3 web components replace ThoughtSpot's components; ThoughtSpot keeps
 * all behaviour (handlers, a11y, refs) through `buttonProps` etc. Components live
 * in `../material-design-system.tsx`. Returning the CDN promise lets the host wait
 * for the custom elements before first render (no flash of unstyled element).
 */
import type { RegisterComponentSlot } from '@thoughtspot/byods-contract';
import { defineBundle } from '../define-bundle';
import {
    MaterialButton,
    MaterialCheckbox,
    MaterialIcon,
    MaterialInput,
    MaterialLink,
    MaterialLoadingIndicator,
    MaterialMenu,
    MaterialModal,
    MaterialTypography,
} from '../material-design-system';

// In a variable so TS treats it as a dynamic import, not a build-time module.
const MATERIAL_CDN = 'https://cdn.jsdelivr.net/npm/@material/web/all.js/+esm';

/** Registers every Material slot; resolves once the web components are defined. */
export const registerMaterialSlots = (registerComponentSlot: RegisterComponentSlot): Promise<unknown> => {
    registerComponentSlot('Button', MaterialButton);
    registerComponentSlot('Input', MaterialInput);
    registerComponentSlot('Menu', MaterialMenu);
    registerComponentSlot('Modal', MaterialModal);
    registerComponentSlot('Checkbox', MaterialCheckbox);
    registerComponentSlot('LoadingIndicator', MaterialLoadingIndicator);
    registerComponentSlot('Link', MaterialLink);
    registerComponentSlot('Icon', MaterialIcon);
    registerComponentSlot('Typography', MaterialTypography);
    return import(/* webpackIgnore: true */ MATERIAL_CDN);
};

export default defineBundle({ mode: 'code', registerSlots: registerMaterialSlots });
