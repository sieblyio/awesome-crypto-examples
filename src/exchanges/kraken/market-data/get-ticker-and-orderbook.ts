import { SpotClient } from '@siebly/kraken-api';

/**
 * Fetch public Kraken spot ticker and order book using @siebly/kraken-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/kraken/market-data/get-ticker-and-orderbook.ts
 */
async function main(): Promise<void> {
  const client = new SpotClient();

  const [ticker, orderBook] = await Promise.all([
    client.getTicker({ pair: 'XBTUSD' }),
    client.getOrderBook({ pair: 'XBTUSD', count: 5 }),
  ]);

  console.log('Kraken ticker keys:', Object.keys(ticker.result));
  console.log('Kraken order book keys:', Object.keys(orderBook.result));
}

main().catch((err: unknown) => {
  console.error('Kraken market-data example failed:', err);
  process.exitCode = 1;
});
