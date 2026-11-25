# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Added `candleSeries()` to fetch price candles for one asset
- Added `latestRates()` to fetch the latest rate for several tickers in one request
- Added the `sourceTickers` field to `CandleSeries`, listing the USD rates a non-USD series is derived from
- `CandleRequest` takes a `start_ts` and `end_ts` range in place of `limit`
- Added the `enrollment_until` field to `EarnCampaign` and `EarnBonus`
- Added the `CandleResolution` type, listing every accepted resolution including `30m`
- Added `tradingSchedule()` to read the trading hours of every stock token

### Changed

- `localCurrency()` now reads the currency from your profile, as the Walt app does
- **Breaking:** `CandleRequest.resolution` now takes a `CandleResolution` instead of any string. Pass one of its values.
- **Breaking:** `PerpOrder.position` can now be `null`. Check it before reading its fields.

## [3.0.0] - 2026-11-20

### Added

- Added `ipos()` and `ipo()` to read the listed IPOs and your subscription order in each
- Added the `abacus_tid` field to `Transaction` and `TransactionDetails`
- Added the `fiatCurrency` option to `WaltClient`
- Added `WaltError`, which `WaltAuthError` and `WaltRequestError` extend

### Changed

- **Breaking:** `transactions()`, `limitOrders()`, `perpOrders()` and `earnCampaignTransactions()` now return every entry as an array. Drop the `limit` and `cursor` arguments.
- **Breaking:** `transactions()` now takes `{ currency }` in place of `accountTransactions()`. Call `transactions({ currency: 'TON' })` instead.
- **Breaking:** `limitOrders()` now filters by `statuses` instead of `status`. Rename the option.
- **Breaking:** `earnCampaigns()` now returns the campaigns as an array. Drop the `campaigns` destructuring.
- **Breaking:** `perpContracts()` now takes `{ contractId }` instead of a bare id. Wrap the id in an object.
- **Breaking:** `balances()`, `coins()`, `coin()`, `charts()` and `priceAtTime()` no longer take a fiat currency. Set `fiatCurrency` on `WaltClient` instead.
- **Breaking:** Renamed `transactionDetails()` to `transaction()`, which takes a numeric id and `{ gateway }`. Call `transaction(row.id, { gateway: row.gateway })`.
- **Breaking:** Renamed `coinDetails()` to `coin()`. Call `coin('TON')`.
- **Breaking:** `WaltClient` now throws `TypeError` instead of `WaltAuthError` without a `tokenProvider`. Catch `TypeError` for that case.
- **Breaking:** Renamed `quote()` to `exchangeQuote()`, which takes `{ from, to, amount }`. Rename the fields.
- **Breaking:** `createExchange()` now takes `{ from, to, amount, localCurrency, wholeBalance }`. Rename the fields; `max_amount` is now `wholeBalance`.
- **Breaking:** `limitOrderQuote()` now takes the currency and `{ side, priceLimit, amount }` or `{ side, priceLimit, quantity }`. Move the arguments into one object.
- **Breaking:** `portfolioHistory()` now takes `{ from, resolution }` with `day` or `month`. Replace `'1d'` and `'1m'`.
- **Breaking:** Renamed `priceForFiatAtTime()` to `priceAtTime()`, which takes the currency and `{ amount, time }`. Call `priceAtTime('TON', { amount, time })`.
- **Breaking:** `priceAtTime()` no longer takes a number as `time`. Pass a `Date` or an ISO 8601 string.
- **Breaking:** `earnRate()` now takes `{ from, to }`. Wrap both currencies in an object.
- **Breaking:** Renamed the `AccountsResponse` and `PnlResponse` types to `Accounts` and `Pnl`. Update the type imports.
- **Breaking:** `portfolio()` is now a function that takes the client. Call `portfolio(client)` instead of `client.portfolio()`.
- Unusable responses and failed Telegram sign-ins now throw a `WaltError` instead of a plain `Error`
- `exchangeQuote()` and `createExchange()` now take the amount as a number or a decimal string, and throw `RangeError` for an amount that is not a number
- Optional fields of `WaltClientOptions` and `TelegramTokenSourceOptions` now accept `undefined`, as in `RefreshTokenSourceOptions`
- A refresh request that gets no response now throws `WaltRequestError` with status `0`
- `WaltAuthError` and `WaltRequestError` now show their own name in stack traces

### Removed

- **Breaking:** Removed `allTransactions()`, `allAccountTransactions()` and `allEarnCampaignTransactions()`. Use `transactions()` and `earnCampaignTransactions()`.
- **Breaking:** Removed the `TransactionsPage`, `LimitOrdersPage`, `PerpOrdersPage`, `EarnTransactionsPage` and `EarnCampaignsResponse` types.
- **Breaking:** Removed `detailsFor()`. Call `transaction()` for each row with `Promise.all`.
- **Breaking:** Removed `frozenBalances()` and `unconfirmedTransactions()`, whose row shape was never known.

### Fixed

- Fixed `walt orders --all` leaving out orders past the newest 100
- Fixed `walt orders` counting open sell orders in the USDT held by open orders

## [2.1.1] - 2026-11-12

### Changed

- `portfolio()` now values a USD account at the latest candle close, matching the total the Walt app shows

### Fixed

- Fixed every request failing with `Illegal invocation` in Cloudflare Workers and browsers

## [2.1.0] - 2026-11-11

### Added

- Added the `@2bad/walt/client` entry point, which runs without Telegram or Node.js APIs
- Added `RefreshTokenSource` to renew tokens from a saved token state without Telegram
- Added `walt token` to print a token state for use on another server

### Changed

- `walt balances` no longer lists balances worth less than 0.01 unless `--all` is given

### Fixed

- Fixed long prices and amounts stretching the `walt perps` and `walt transactions` tables

## [2.0.0] - 2026-11-07

### Highlights

- **Command line:** the read-only `walt` command shows balances, history, prices, quotes, orders, perps and earn.
- **Perpetual futures:** read contracts, open and closed positions, and orders.

### Added

- Added `balances()`, which includes USDT held by open limit orders
- Added `perpContracts()`, `perpSystemStatus()`, `perpPositions()` and `perpOrders()` to read perpetual futures
- Added `candles()` to fetch price candles for several assets in one request
- Added the read-only `walt` command for balances, history, transactions, prices, quotes, orders, perps and earn

### Removed

- **Breaking:** Removed the `telegram-login` command. Use `walt login` instead.

## [1.0.1] - 2026-11-02

### Fixed

- Fixed `telegram-login` failing with a misleading error when the API id is not a number

## [1.0.0] - 2026-11-02

### Highlights

- **Portfolio tracking:** read balances, prices, transaction history, profit and loss, and staked funds.
- **Exchange:** quote and perform exchanges between assets.
- **Limit orders:** read open and past limit orders, quotes and price bounds.

### Added

- Added `WaltClient` with the `tokenProvider`, `baseUrl` and `fetch` options
- `tokenProvider` is called again with the rejected token after a 401
- Added `TelegramTokenSource` to sign in over Telegram and renew tokens automatically
- Added the `storage` option to `TelegramTokenSource` to reuse tokens across restarts
- Added the `authUrl` option to `TelegramTokenSource`
- Added `accounts()`, `portfolio()`, `pnl()` and `frozenBalances()` to read balances
- Added `portfolioHistory()` to read balance, profit and loss, deposits and withdrawals per day or month
- Added `earnCampaigns()`, `earnCampaignTransactions()` and `earnRate()` to read staked funds
- Added `allEarnCampaignTransactions()` to read every deposit, withdrawal and payout in a campaign
- Added `coins()`, `coinDetails()`, `charts()`, `priceForFiatAtTime()` and `localCurrency()` to read prices
- Added `availableExchanges()`, `quote()` and `createExchange()` to exchange between assets
- Added `limitOrders()`, `limitOrder()`, `limitOrderQuote()`, `limitOrderBounds()` and `limitOrderTokens()` to read limit orders
- Added `transactions()`, `accountTransactions()`, `transactionDetails()` and `unconfirmedTransactions()`
- Added `allTransactions()` and `allAccountTransactions()` to read a whole transaction history
- Added `detailsFor()` to look up details for many transactions at once
- Added `normalizeTransaction()` to split a transaction into received, sent and fee legs
- Added retries with backoff on 429, 502, 503 and 504, set by `retries` and `retryDelayMs`
- Added the `maxConcurrent` option to limit how many requests run at once
- Added `WaltRequestError` with the HTTP `status` and response `body`, and `WaltAuthError` for rejected tokens
