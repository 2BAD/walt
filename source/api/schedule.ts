export type TradingSchedule = {
  open: boolean
  /** Seen: `regular`. */
  session: string
  since: string
  until: string
  /** Seen: `extended`. */
  next_session: string
  /** In order. Seen: `extended`, `regular`, `extended`. */
  today: { session: string; from: string; to: string }[]
}
