/**
 * First-touch attribution capture.
 *
 * Stored in sessionStorage so a mid-session internal navigation does not
 * clobber the acquisition source. Never written to a URL.
 *
 * NOTE: Google Forms silently discards any entry.* ID that is not a real
 * question on the form, so these values cannot be posted as their own fields
 * until real questions exist. Until then they are appended to the message
 * field body - that changes field CONTENT, never field NAMES.
 */

const KEY = 'mx_attr';

const PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'msclkid',
] as const;

export type Attribution = Record<string, string>;

function read(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}') as Attribution;
  } catch {
    return {};
  }
}

/** Capture on first landing only. Safe to call on every page. */
export function capture(): void {
  try {
    if (sessionStorage.getItem(KEY)) return;

    const qs = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const p of PARAMS) {
      const v = qs.get(p);
      if (v) found[p] = v.slice(0, 200);
    }

    // Record landing context even with no UTM params - still useful.
    found.landing_path = window.location.pathname;
    if (document.referrer) found.referrer = document.referrer.slice(0, 300);
    found.first_seen = new Date().toISOString();

    sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    /* private mode / blocked storage - attribution is optional, never fatal */
  }
}

export function getAttribution(): Attribution {
  return read();
}

/** Compact one-block summary appended to a message field. */
export function attributionSummary(): string {
  const a = read();
  const parts = Object.entries(a)
    .filter(([k]) => k !== 'first_seen')
    .map(([k, v]) => `${k.replace(/^utm_/, '')}=${v}`);
  return parts.length ? `\n\n---\n${parts.join(' | ')}` : '';
}

capture();
