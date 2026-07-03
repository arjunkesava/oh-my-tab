import type { ReactNode } from "react";
import type { Tier } from "@/utilities/types";
import { useEntitlements } from "@/store/useEntitlements";

interface ProGateProps {
  /** Tier required to use the wrapped capability. */
  tier?: Tier;
  /** Rendered when the current entitlement does not permit the tier. */
  fallback?: ReactNode;
  children: ReactNode;
}

/**
 * Single gate point for future Pro-only features.
 *
 * Today `canUse` returns true for every tier, so children always render and
 * nothing is locked. When Pro ships, only this component and the entitlements
 * store change — feature code stays the same.
 */
export function ProGate({ tier = "free", fallback = null, children }: ProGateProps) {
  const canUse = useEntitlements((state) => state.canUse);
  return <>{canUse(tier) ? children : fallback}</>;
}
