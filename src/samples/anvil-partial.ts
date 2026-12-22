/**
 * DEMO — one component fails.  → window.AnvilPartial
 *
 * Same as anvil-code, but Acme's code for the Liveboard header buttons throws.
 * ThoughtSpot's per-slot error boundary catches it per button: those fall back
 * to ThoughtSpot's, every other button stays Acme's.
 */
import type { ButtonSlotRenderProps, RegisterComponentSlot } from '@thoughtspot/byods-contract';
import React from 'react';
import { AnvilButton } from '../anvil-design-system';
import { defineBundle } from '../define-bundle';
import anvilCode from './anvil-code';

const HEADER_IDS = new Set([
    'pinboard-header-info-button',
    'favourite-button',
    'refresh-time-button',
    'share-button',
    'header-menu-button',
]);

const PartlyBrokenButton: React.FC<ButtonSlotRenderProps> = (props) => {
    if (HEADER_IDS.has(String((props.buttonProps as Record<string, unknown>)['data-testid']))) {
        throw new Error('Acme Button: header icon map not loaded');
    }
    return React.createElement(AnvilButton, props);
};

export default defineBundle({
    mode: 'code',
    registerSlots(registerComponentSlot: RegisterComponentSlot) {
        const ready = anvilCode.register(registerComponentSlot, { orgId: 0 } as never);
        registerComponentSlot('Button', PartlyBrokenButton); // last registration wins
        return ready;
    },
});
