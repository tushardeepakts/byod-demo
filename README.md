# BYOD live prototype

A walkthrough of bringing a customer design system into embedded ThoughtSpot:
the same Liveboard before and after a customer bundle replaces ThoughtSpot's
components.

Live page: https://tushardeepakts.github.io/byod-demo/

## To see it working

- Be on the ThoughtSpot VPN.
- Open https://172.32.176.76:8443 once in the same browser, accept the
  certificate warning and sign in. The page embeds that cluster.

## What is where

- `index.html`, `vendor/`: the demo page and the Visual Embed SDK.
- `dist/samples/*.umd.js`: the customer bundles (Anvil 2, Material 3), loaded
  by the cluster from jsDelivr, which stands in for the customer's CDN.
- `src/samples/`: the bundles' source.

The cluster runs a prototype ThoughtSpot frontend with the component-slot
loader; it is not a released feature.
