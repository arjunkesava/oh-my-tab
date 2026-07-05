/**
 * Currency parsing and conversion for the spotlight `cur` command.
 *
 * NOTE: Unlike the rest of the extension, this feature performs a single
 * network request to a public exchange-rate service (open.er-api.com, no API
 * key required) to fetch live rates. Only the currency codes are sent — no
 * personal data leaves the device.
 */

export interface ParsedCurrency {
  amount: number;
  from: string;
  to: string;
}

export interface ConversionResult {
  rate: number;
  result: number;
}

const CURRENCY_QUERY = /^\s*([\d.,]+)?\s*([a-z]{3})\s*(?:to|in|->|→|=|>)?\s*([a-z]{3})\s*$/i;

const RATES_ENDPOINT = "https://open.er-api.com/v6/latest";

/**
 * Parses inputs such as "456 AED to INR", "100 usd eur", or "aed inr" (amount
 * defaults to 1). Returns `null` when the shape is not recognized.
 */
export function parseCurrencyQuery(query: string): ParsedCurrency | null {
  const match = query.match(CURRENCY_QUERY);
  if (!match) {
    return null;
  }

  const amount = Number.parseFloat((match[1] ?? "1").replace(/,/g, ""));
  if (Number.isNaN(amount)) {
    return null;
  }

  return {
    amount,
    from: match[2].toUpperCase(),
    to: match[3].toUpperCase(),
  };
}

/** Fetches the live rate and computes the converted amount. */
export async function convertCurrency(
  { amount, from, to }: ParsedCurrency,
  signal?: AbortSignal
): Promise<ConversionResult> {
  const response = await fetch(`${RATES_ENDPOINT}/${encodeURIComponent(from)}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Rate request failed with status ${response.status}`);
  }

  const data: unknown = await response.json();
  if (
    typeof data !== "object" ||
    data === null ||
    (data as { result?: string }).result !== "success"
  ) {
    throw new Error("Rate service returned an unexpected response");
  }

  const rates = (data as { rates?: Record<string, number> }).rates;
  const rate = rates?.[to];
  if (typeof rate !== "number" || !Number.isFinite(rate)) {
    throw new Error(`No rate available for ${to}`);
  }

  return { rate, result: amount * rate };
}
