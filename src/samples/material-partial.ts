/**
 * DEMO — one component fails.  → window.MaterialPartial
 *
 * Same as material-code, but Acme's code for the Liveboard header buttons
 * throws while drawing (for example a bug in their header icon map).
 * ThoughtSpot's per-slot error boundary (SlotBoundary) catches it for each of
 * those buttons only: they fall back to ThoughtSpot's own button, while every
 * other button (Ask AI, chart menus, ...) stays Acme's.
 */
import type { ButtonSlotRenderProps, RegisterComponentSlot } from '@thoughtspot/byods-contract';
import React from 'react';
import { defineBundle } from '../define-bundle';
import { MaterialButton } from '../material-design-system';
import { registerMaterialSlots } from './material-code';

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
    return React.createElement(MaterialButton, props);
};

export default defineBundle({
    mode: 'code',
    registerSlots(registerComponentSlot: RegisterComponentSlot) {
        const ready = registerMaterialSlots(registerComponentSlot);
        registerComponentSlot('Button', PartlyBrokenButton); // last registration wins
        return ready;
    },
});
