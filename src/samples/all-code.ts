/**
 * SAMPLE — every component example in 'code' mode.  → window.AcmeAllCode
 *
 * Registers Acme's own markup for all 17 slots in `src/components/*`.
 * ThoughtSpot keeps behaviour (handlers, a11y, refs) through each slot's
 * render props. Button and Typography stay ThoughtSpot's here; see the
 * Material / Anvil samples for those.
 */
import { COMPONENT_EXAMPLES } from '../components';
import { defineBundle } from '../define-bundle';

export default defineBundle({
    mode: 'code',
    registerSlots: register => {
        COMPONENT_EXAMPLES.forEach(example => example.registerCode(register));
    },
});
