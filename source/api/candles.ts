export type CandleResolution = '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1d' | '1w' | '1mo'

export type CandleRequest = {
  /** `<currency>/USD/SPOT`, or `<base>/USD/PERP_TRADE` for a perps contract. */
  ticker: string
  resolution: CandleResolution
} & (
  | {
      /** The latest candles, at least 1. A request, or a whole batch, may ask for 3000 candles at most. */
      limit: number
    }
  | {
      /** In ms. A request, or a whole batch, may span 3000 candles at most. */
      start_ts: number
      /** In ms. */
      end_ts: number
    }
)

export type Candle = { o: string; h: string; l: string; c: string; v: string }

export type TickerRate = { ticker: string; rate: string }

export type CandleSeries = {
  ticker: string
  resolution: CandleResolution
  /** Opening time of the first candle, in ms. */
  start_ts: number
  candles: Candle[]
  /** The USD tickers a non-USD series is derived from, with their latest rates. Absent on a USD series. */
  sourceTickers?: TickerRate[]
}
