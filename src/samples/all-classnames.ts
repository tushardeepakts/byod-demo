/**
 * SAMPLE — every component example in 'classNames' mode.  → window.AcmeAllClassNames
 *
 * Overrides that keep ThoughtSpot's own classes (`state.classNames`) and add
 * Acme's: Chip and Popover. Registered through 'code' mode because
 * define-bundle's 'classNames' mode is the Button/Typography shortcut; see
 * the Material / Anvil classNames samples for those two.
 */
import { COMPONENT_EXAMPLES } from '../components';
import { defineBundle } from '../define-bundle';

export default defineBundle({
    mode: 'code',
    registerSlots: register => {
        COMPONENT_EXAMPLES.forEach(example => example.registerClassNames?.(register));
    },
});
