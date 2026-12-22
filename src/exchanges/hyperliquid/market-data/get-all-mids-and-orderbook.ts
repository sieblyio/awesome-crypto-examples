import { RestClient } from '@siebly/hyperliquid-api';

/**
 * Fetch live Hyperliquid mid prices and top-of-book depth using @siebly/hyperliquid-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/hyperliquid/market-data/get-all-mids-and-orderbook.ts
 */
async function main(): Promise<void> {
  const client = new RestClient();

  const [mids, orderBook] = await Promise.all([
    client.getAllMids(),
    client.getOrderBook({ coin: 'BTC' }),
  ]);

  console.log('Sample mid prices:', {
    BTC: mids.BTC,
    ETH: mids.ETH,
    SOL: mids.SOL,
  });

  const [bids, asks] = orderBook.levels;
  console.log('BTC top of book:', {
    coin: orderBook.coin,
    bestBid: bids[0],
    bestAsk: asks[0],
    levelsPerSide: { bids: bids.length, asks: asks.length },
  });
}

main().catch((err: unknown) => {
  console.error('Hyperliquid market-data example failed:', err);
  process.exitCode = 1;
});
