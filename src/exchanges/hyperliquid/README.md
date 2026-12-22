# Hyperliquid TypeScript Examples

Examples using [`@siebly/hyperliquid-api`](https://github.com/sieblyio/hyperliquid-api) for the Hyperliquid REST API and WebSocket streams.

- Documentation: [Hyperliquid TypeScript SDK Docs](https://docs.siebly.com/hyperliquid/)
- Website: [siebly.com](https://siebly.com) / [siebly.io](https://siebly.io)
- npm package: [`@siebly/hyperliquid-api`](https://www.npmjs.com/package/@siebly/hyperliquid-api)

## Examples

- `market-data/get-all-mids-and-orderbook.ts`: fetch live mid prices and the BTC L2 order book over REST (no keys required).
- `websockets/stream-l2-book-and-trades.ts`: stream live BTC order book updates and trades over WebSockets (no keys required).
- `orders/place-limit-order.ts`: submit a typed limit order on Hyperliquid testnet using an API wallet private key.

## Running an example

```bash
npx ts-node src/exchanges/hyperliquid/market-data/get-all-mids-and-orderbook.ts
```

For private trading endpoints, approve a dedicated Hyperliquid API (agent) wallet with the minimum permissions needed for trading, never expose your master wallet private key on a server, and lock down any exchange API keys you use alongside it with strict IP whitelists and minimum permissions.
