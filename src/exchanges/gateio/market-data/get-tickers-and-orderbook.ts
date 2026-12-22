import { RestClient } from 'gateio-api';

/**
 * Fetch public Gate.io spot ticker and order book using gateio-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/gateio/market-data/get-tickers-and-orderbook.ts
 */
async function main(): Promise<void> {
  const client = new RestClient();

  const [tickers, orderBook] = await Promise.all([
    client.getSpotTicker({ currency_pair: 'BTC_USDT' }),
    client.getSpotOrderBook({ currency_pair: 'BTC_USDT', limit: 5 }),
  ]);

  console.log('Gate.io BTC_USDT:', {
    last: tickers[0]?.last,
    bestBid: orderBook.bids[0],
    bestAsk: orderBook.asks[0],
  });
}

main().catch((err: unknown) => {
  console.error('Gate.io market-data example failed:', err);
  process.exitCode = 1;
});
