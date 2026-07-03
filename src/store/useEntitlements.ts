import { create } from "zustand";
import type { Tier } from "@/utilities/types";

/**
 * Entitlement seam for a future "Pro" subscription.
 *
 * Today every capability is FREE: `canUse` always returns true and there is
 * no paywall UI. When a Pro tier ships, wire `isPro` to a license/payment
 * check here and mark specific features with `tier: "pro"` in constants —
 * no feature component needs to change.
 */
interface EntitlementsState {
  isPro: boolean;
  /** Returns whether a capability of the given tier is currently usable. */
  canUse: (tier: Tier) => boolean;
}

export const useEntitlements = create<EntitlementsState>(() => ({
  // All features are free for now. Flip / derive this from a license later.
  isPro: false,
  canUse: (_tier: Tier) => {
    // Placeholder: everything is available regardless of tier today.
    return true;
  },
}));
