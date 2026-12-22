import { SpotClient } from '@siebly/htx-api';

/**
 * Fetch public HTX spot ticker and market depth using @siebly/htx-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/htx/market-data/get-tickers-and-depth.ts
 */
async function main(): Promise<void> {
  const client = new SpotClient();

  const [ticker, depth] = await Promise.all([
    client.getTicker({ symbol: 'btcusdt' }),
    client.getMarketDepth({ symbol: 'btcusdt', depth: 5, type: 'step0' }),
  ]);

  console.log('HTX btcusdt:', {
    close: ticker.tick.close,
    bestBid: depth.tick.bids[0],
    bestAsk: depth.tick.asks[0],
  });
}

main().catch((err: unknown) => {
  console.error('HTX market-data example failed:', err);
  process.exitCode = 1;
});
