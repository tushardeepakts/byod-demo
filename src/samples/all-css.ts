/**
 * SAMPLE — every component example in 'css' mode.  → window.AcmeAllCss
 *
 * Registers no component: ThoughtSpot renders its own Checkbox, Chip, Menu,
 * Modal, SegmentControl and Tab, re-skinned by the Acme theme vars. Slots
 * without theme vars stay ThoughtSpot's look (see each component README).
 *
 * Built directly (not through define-bundle's css mode, which also appends a
 * Material focus ring to every button): it injects only the Acme theme.
 */
import { BYODS_CONTRACT_VERSION, type DesignSystemBundle } from '@thoughtspot/byods-contract';
import { COMPONENT_EXAMPLES } from '../components';
import type { ThemeValues } from '../components/shared/component-example';
import { injectTheme } from '../components/shared/style';

const ACME_THEME: ThemeValues = Object.assign(
    {},
    ...COMPONENT_EXAMPLES.map(example => example.theme ?? {}),
);

const bundle: DesignSystemBundle & { mode: 'css' } = {
    contractVersion: BYODS_CONTRACT_VERSION,
    mode: 'css',
    register() {
        injectTheme('acme-all-theme', ACME_THEME);
    },
};

export default bundle;
