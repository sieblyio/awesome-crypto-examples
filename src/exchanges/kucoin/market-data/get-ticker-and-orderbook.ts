import { SpotClient } from 'kucoin-api';

/**
 * Fetch public KuCoin spot ticker and L20 order book using kucoin-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/kucoin/market-data/get-ticker-and-orderbook.ts
 */
async function main(): Promise<void> {
  const client = new SpotClient();

  const [ticker, orderBook] = await Promise.all([
    client.getTicker({ symbol: 'BTC-USDT' }),
    client.getOrderBookLevel20({ symbol: 'BTC-USDT' }),
  ]);

  console.log('KuCoin BTC-USDT:', {
    price: ticker.data.price,
    bestBid: orderBook.data.bids[0],
    bestAsk: orderBook.data.asks[0],
  });
}

main().catch((err: unknown) => {
  console.error('KuCoin market-data example failed:', err);
  process.exitCode = 1;
});
