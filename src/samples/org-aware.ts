/**
 * SAMPLE 7 — org-aware bundle.  → window.OrgAware
 *
 * One bundle, different design per org. ThoughtSpot passes `{ orgId }` to
 * `register`; `byOrg["<orgId>"]` replaces the top-level fields for that org.
 * Orgs not listed get the top-level definition (and so do older hosts that
 * pass no context).
 *
 *   org -1 ("All orgs")  → Material Design (CSS only, #6750a4, 20px pill)
 *   org 0 (primary org)  → ServiceTitan Anvil (classNames, #0265DC, 6px)
 *   any other org        → Material Design (top-level default)
 *
 * Add more orgs by id: `byOrg: { '0': {...}, '7': {...} }`.
 *
 * To pick a different BUNDLE per org instead, do it host-side:
 *   customizations.componentOverrides = {
 *     bundleUrl, globalName, contractVersion,          // default
 *     byOrg: { "7": { bundleUrl, globalName, contractVersion }, "9": null },
 *   }
 * (`null` = no overrides for that org.)
 */
import { defineBundle } from '../define-bundle';
import { ANVIL_BUTTON_STYLES, ANVIL_TYPOGRAPHY_STYLES } from './anvil-classnames';
import { ANVIL_THEME } from './anvil-css';
import { MATERIAL_THEME } from './material-css';

const MATERIAL = { mode: 'css', theme: MATERIAL_THEME } as const;

export default defineBundle({
    // Default for every org not listed below: Material.
    ...MATERIAL,
    registerSlots: () => undefined,
    byOrg: {
        // "All orgs" admin context: Material.
        '0': MATERIAL,
        // Primary org: Anvil.
        '2048326232': {
            mode: 'classNames',
            theme: ANVIL_THEME,
            buttonStyles: ANVIL_BUTTON_STYLES,
            typographyStyles: ANVIL_TYPOGRAPHY_STYLES,
        },
    },
});
