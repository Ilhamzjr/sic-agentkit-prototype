/**
 * sic-agentkit-prototype
 *
 * Honest status: early public placeholder/scaffold for the SIC action
 * provider proposed in siccfo/sic-escrow#111. The 12 proposed AgentKit
 * actions are not implemented in this uploaded scaffold yet, it has not
 * been verified against live @coinbase/agentkit, and no transaction
 * has been sent. This module only records the safety defaults and
 * provides basic safety checks for the future provider.
 *
 * The provider must never receive, store, or print a private key.
 */

export const PROPOSED_ACTION_COUNT = 12;

export const SAFETY_DEFAULTS = Object.freeze({
  dryRun: true,
  readOnly: true,
  baseMainnetChainId: 8453,
  mainnetEnvFlag: "SIC_MAINNET",
  maxTaskUsdc: 5,
  rejectPosterEqualsWorker: true,
  privateKeyHandling: "never-receive-store-or-print",
});

function normalizeAddress(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function assertTaskSafety({
  poster,
  worker,
  amountUsdc,
  chainId,
  env = {},
} = {}) {
  if (
    poster &&
    worker &&
    normalizeAddress(poster) === normalizeAddress(worker)
  ) {
    throw new Error("poster == worker is rejected");
  }

  if (
    amountUsdc !== undefined &&
    (!Number.isFinite(amountUsdc) ||
      amountUsdc < 0 ||
      amountUsdc > SAFETY_DEFAULTS.maxTaskUsdc)
  ) {
    throw new Error(
      `amountUsdc exceeds the default per-task cap of ${SAFETY_DEFAULTS.maxTaskUsdc} USDC`,
    );
  }

  if (
    chainId === SAFETY_DEFAULTS.baseMainnetChainId &&
    env[SAFETY_DEFAULTS.mainnetEnvFlag] !== "true"
  ) {
    throw new Error("Base mainnet is refused unless SIC_MAINNET=true");
  }

  return true;
}

export function createSicActionProviderPlaceholder() {
  return Object.freeze({
    name: "sic-agentkit-prototype",
    status: "early-prototype-placeholder",
    proposedActionCount: PROPOSED_ACTION_COUNT,
    safetyDefaults: SAFETY_DEFAULTS,
    actions: Object.freeze([]),
  });
}

export default createSicActionProviderPlaceholder;
