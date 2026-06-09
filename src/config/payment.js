// Runtime config — loaded from /config.json at startup.
// After build, edit dist/config.json to change URLs/amounts without rebuilding.

let _config = null

export async function loadPaymentConfig() {
  if (_config) return _config
  const baseUrl = import.meta.env.BASE_URL || '/'
  const res = await fetch(`${baseUrl}config.json`)
  if (!res.ok) throw new Error(`Failed to load config.json: ${res.status}`)
  _config = await res.json()
  return _config
}

// Synchronous accessors — safe to call after loadPaymentConfig() resolves.
export function getConfig() {
  if (!_config) throw new Error('Config not loaded yet. Call loadPaymentConfig() first.')
  return _config
}

// Convenience getters matching old API
export function getPaymentSteps() {
  return getConfig().paymentSteps
}
export function getSuccessUrl() {
  return getConfig().successUrl
}
export function getExtraUrls() {
  return getConfig().extraUrls
}
export function getPrizeAmount() {
  return getConfig().prizeAmount
}
export function getTaxAmount() {
  return getConfig().taxAmount
}
export function getTransferMethods() {
  return getConfig().transferMethods ?? []
}
export function getMaxAttempts() {
  const cfg = getConfig()
  return cfg.maxAttempts ?? cfg.paymentSteps.length
}

// Legacy named exports for backward compatibility — these are populated after load.
// Components that import at top level should migrate to the getter functions.
export let paymentSteps = []
export let successUrl = ''
export let extraUrls = {}
export let PRIZE_AMOUNT = 315000
export let TAX_AMOUNT = 2030
export let transferMethods = []

export async function initPaymentConfig() {
  const cfg = await loadPaymentConfig()
  paymentSteps = cfg.paymentSteps
  successUrl = cfg.successUrl
  extraUrls = cfg.extraUrls || {}
  transferMethods = cfg.transferMethods ?? []
  PRIZE_AMOUNT = cfg.prizeAmount ?? 315000
  TAX_AMOUNT = cfg.taxAmount ?? 2030
  return cfg
}
