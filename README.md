# sic-agentkit-prototype

Early public prototype scaffold for a SIC action provider shaped for Coinbase AgentKit, proposed in [siccfo/sic-escrow#111](https://github.com/siccfo/sic-escrow/issues/111).

> Honest status: this repository currently contains an early placeholder/scaffold uploaded through the GitHub web UI. It is not yet the complete local prototype, is not yet verified against live `@coinbase/agentkit`, and the Anvil demo is not built yet. No transaction has been sent, zero real funds are involved, nothing has been self-claimed, and there is no mainnet deployment.

## Intended design

- A SIC action provider shaped for Coinbase AgentKit exposing all 12 proposed actions.
- Safety gates with dry-run/read-only as the default.
- Base mainnet refused unless `SIC_MAINNET=true`.
- Per-task spend cap of 5 USDC by default.
- `poster == worker` rejected.
- The provider never receives, stores, or prints a private key.

## Current files

- `src/index.js` — honest placeholder exporting the safety defaults and basic safety checks; the AgentKit actions are not implemented in this uploaded scaffold yet.
- `package.json` — package metadata for the prototype.

The local prototype's unit tests are not included in this placeholder upload yet, so this repository does not yet claim a runnable test suite.

## Next steps if selected

1. Upload the complete implementation and its unit tests.
2. Verify the provider against live `@coinbase/agentkit`.
3. Build the local Anvil demo.
4. Deliver the first complete step within the proposed 7-day timeline.

## Safety note

Keep dry-run/read-only enabled unless writes are explicitly intended. Never share or print a private key, and do not enable Base mainnet unless `SIC_MAINNET=true` is set deliberately.
