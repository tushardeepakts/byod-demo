/**
 * SAMPLE 6 — ServiceTitan Anvil, code override.  → window.AnvilCode
 *
 * Anvil 2 components replace ThoughtSpot's; ThoughtSpot keeps all behaviour via
 * `buttonProps` etc. Components live in `../anvil-design-system.tsx` (each wraps
 * itself in <AnvilProvider>). Anvil's CSS rides inside the JS (style-loader).
 * Needs a React-18 host. Menu / Modal not mapped → ThoughtSpot default.
 */
import type { RegisterComponentSlot } from '@thoughtspot/byods-contract';
import { defineBundle } from '../define-bundle';
import {
    AnvilButton,
    AnvilCheckbox,
    AnvilIcon,
    AnvilInput,
    AnvilLink,
    AnvilLoadingIndicator,
    AnvilTypography,
} from '../anvil-design-system';

export default defineBundle({
    mode: 'code',
    registerSlots(registerComponentSlot: RegisterComponentSlot) {
        registerComponentSlot('Button', AnvilButton);
        registerComponentSlot('Input', AnvilInput);
        registerComponentSlot('Checkbox', AnvilCheckbox);
        registerComponentSlot('Icon', AnvilIcon);
        registerComponentSlot('Link', AnvilLink);
        registerComponentSlot('LoadingIndicator', AnvilLoadingIndicator);
        registerComponentSlot('Typography', AnvilTypography);
    },
});
