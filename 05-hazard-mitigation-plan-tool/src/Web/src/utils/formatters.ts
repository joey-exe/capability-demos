export function formatUsd(amount: number): string {
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`;
  return `$${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

export function formatDate(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export interface RiskTierStyle {
  label: string;
  fill: string;
  badgeBg: string;
  badgeText: string;
  border: string;
}

/**
 * B3-A risk ramp: Hazard Orange (high), muted ink (moderate),
 * Orbital Cyan / Nominal Green (low). Labels travel with every swatch.
 */
export function getRiskTier(score: number): RiskTierStyle {
  if (score >= 78) {
    return {
      label: 'Very High',
      fill: 'var(--risk-vh-fill)',
      badgeBg: 'var(--orange-well)',
      badgeText: 'var(--orange)',
      border: 'var(--orange)'
    };
  }
  if (score >= 60) {
    return {
      label: 'Relatively High',
      fill: 'var(--risk-rh-fill)',
      badgeBg: 'var(--orange-well)',
      badgeText: 'var(--orange)',
      border: 'var(--orange)'
    };
  }
  if (score >= 42) {
    return {
      label: 'Relatively Moderate',
      fill: 'var(--risk-mod-fill)',
      badgeBg: 'var(--panel-alt)',
      badgeText: 'var(--ink)',
      border: 'var(--border-strong)'
    };
  }
  if (score >= 25) {
    return {
      label: 'Relatively Low',
      fill: 'var(--risk-rl-fill)',
      badgeBg: 'var(--cyan-well)',
      badgeText: 'var(--cyan)',
      border: 'var(--cyan)'
    };
  }
  return {
    label: 'Very Low',
    fill: 'var(--risk-vl-fill)',
    badgeBg: 'var(--green-well)',
    badgeText: 'var(--green)',
    border: 'var(--green)'
  };
}

export const RISK_LEGEND_TIERS = [
  { min: 78, range: '78 - 100', label: 'Very High', color: 'var(--risk-vh-fill)' },
  { min: 60, range: '60 - 77.9', label: 'Relatively High', color: 'var(--risk-rh-fill)' },
  { min: 42, range: '42 - 59.9', label: 'Relatively Moderate', color: 'var(--risk-mod-fill)' },
  { min: 25, range: '25 - 41.9', label: 'Relatively Low', color: 'var(--risk-rl-fill)' },
  { min: 0, range: '0 - 24.9', label: 'Very Low', color: 'var(--risk-vl-fill)' }
];
