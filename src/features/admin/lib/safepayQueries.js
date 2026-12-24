export const PENDING_PAYMENTS_QUERY_KEY = ['admin-safepay-pending']
export const PENDING_PAYMENTS_COUNT_QUERY_KEY = ['admin-safepay-pending-count']

const TEN_MINUTES_MS = 10 * 60 * 1000

export function getPendingSafePayCutoff() {
  return new Date(Date.now() - TEN_MINUTES_MS).toISOString()
}
