/**
 * SAMPLE 8 — one bundle, a different design system per org.  → window.OrgModes
 *
 * ThoughtSpot passes `{ orgId }` to `register`; `byOrg["<orgId>"]` replaces the
 * top-level definition for that org. Switch org in ThoughtSpot (org switcher)
 * to see the change with the same bundle URL. Ids are from the test cluster
 * (172.32.82.116); change the keys for another cluster.
 *
 *   org -1 ("All orgs")               → ThoughtSpot's own radiant components (no override)
 *   org 0 (Primary)                   → Anvil look, 'classNames' mode
 *   org 2048326232 (AnvilOrg)         → Anvil theme vars, 'css' mode (radiant components)
 *   org 2136784517 (Material)         → Material 3 web components, 'code' mode
 *   any other org, or an older host   → no override
 */
import { defineBundle } from '../define-bundle';
import { ANVIL_BUTTON_STYLES, ANVIL_TYPOGRAPHY_STYLES } from './anvil-classnames';
import { ANVIL_THEME } from './anvil-css';
import { registerMaterialSlots } from './material-code';

const PRIMARY_ORG_ID = '0';
const ANVIL_ORG_ID = '2048326232';
const MATERIAL_ORG_ID = '2136784517';

export default defineBundle({
    // Default: register nothing, so radiant renders as usual.
    mode: 'code',
    registerSlots: () => undefined,
    byOrg: {
        [PRIMARY_ORG_ID]: {
            mode: 'classNames',
            theme: ANVIL_THEME,
            buttonStyles: ANVIL_BUTTON_STYLES,
            typographyStyles: ANVIL_TYPOGRAPHY_STYLES,
        },
        [ANVIL_ORG_ID]: { mode: 'css', theme: ANVIL_THEME },
        [MATERIAL_ORG_ID]: { mode: 'code', registerSlots: registerMaterialSlots },
    },
});
