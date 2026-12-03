// Contribution type per deferral source, as set in the Admin portal under
// Plan Configuration > Sources > Contribution Type (Min and Max). Story 308511:
// Dollar = $ only, Percentage = % only, Both = $ and % fields side by side.
// Dollar limits are per paycheck; percentage limits are % of pay.

export const SOURCE_CONFIG_KEY = 'lg-source-config'
export const SOURCE_CONFIG_EVENT = 'lg-source-config-change'

// Source names exactly as configured in the Admin portal.
const NAMES = { pre: 'EEPreTax', roth: 'EERoth' }

const LIMITS = {
  pre: { pct: { min: 1, max: 75 }, dollar: { min: 10, max: 2500 } },
  roth: { pct: { min: 1, max: 50 }, dollar: { min: 10, max: 1500 } }
}

// Prototype demo presets (Prototype demo menu) so each admin setup can be shown.
export const SOURCE_PRESETS = [
  { id: 'default', label: 'Pre-Tax: Both · Roth: %', hint: 'Default admin setup', types: { pre: 'both', roth: 'percentage' } },
  { id: 'dollar', label: 'Pre-Tax: $ · Roth: %', hint: 'Dollar-only source', types: { pre: 'dollar', roth: 'percentage' } },
  { id: 'all-both', label: 'Pre-Tax: Both · Roth: Both', hint: 'Every source allows $ and %', types: { pre: 'both', roth: 'both' } },
  { id: 'all-pct', label: 'Pre-Tax: % · Roth: %', hint: 'Percentage only', types: { pre: 'percentage', roth: 'percentage' } }
]

export function sourcePresetId() {
  try {
    const id = sessionStorage.getItem(SOURCE_CONFIG_KEY)
    return SOURCE_PRESETS.some((p) => p.id === id) ? id : 'default'
  } catch {
    return 'default'
  }
}

export function setSourcePreset(id) {
  try {
    sessionStorage.setItem(SOURCE_CONFIG_KEY, id)
  } catch {
    /* demo only */
  }
  window.dispatchEvent(new Event(SOURCE_CONFIG_EVENT))
}

// { pre: { type, pct:{min,max}, dollar:{min,max} }, roth: {...} }
export function sourceConfig() {
  const preset = SOURCE_PRESETS.find((p) => p.id === sourcePresetId()) || SOURCE_PRESETS[0]
  return Object.fromEntries(Object.entries(preset.types).map(([src, type]) => [src, { type, name: NAMES[src], ...LIMITS[src] }]))
}

export const allowsPct = (cfg) => cfg.type === 'percentage' || cfg.type === 'both'
export const allowsDollar = (cfg) => cfg.type === 'dollar' || cfg.type === 'both'
