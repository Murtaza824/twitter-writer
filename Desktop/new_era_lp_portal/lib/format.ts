/**
 * Format a dollar amount to compact notation.
 * Examples:
 *   formatUSD(1300000) → "$1.30M"
 *   formatUSD(250000)  → "$250K"
 *   formatUSD(1250)    → "$1,250"
 */
export function formatUSD(n: number): string {
  const abs = Math.abs(n)
  const sign = n < 0 ? '-' : ''

  if (abs >= 1_000_000) {
    const millions = abs / 1_000_000
    return `${sign}$${millions.toFixed(2)}M`
  }

  if (abs >= 1_000) {
    const thousands = abs / 1_000
    // If it rounds cleanly to a whole number, omit decimals
    if (thousands === Math.floor(thousands)) {
      return `${sign}$${thousands.toFixed(0)}K`
    }
    return `${sign}$${thousands.toFixed(0)}K`
  }

  return `${sign}$${abs.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

/**
 * Format a multiple to two decimal places with "x" suffix.
 * Example: formatMult(1.2) → "1.20x"
 */
export function formatMult(n: number): string {
  return `${n.toFixed(2)}x`
}

/**
 * Format a date to "Apr 29, 2026" style.
 */
export function formatDate(d: string | Date): string {
  const date = typeof d === 'string' ? new Date(d) : d
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
