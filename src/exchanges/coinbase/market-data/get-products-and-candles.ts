import { CBAdvancedTradeClient } from 'coinbase-api';

/**
 * Fetch public Coinbase Advanced Trade product info and order book using coinbase-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/coinbase/market-data/get-products-and-candles.ts
 */
async function main(): Promise<void> {
  const client = new CBAdvancedTradeClient();

  const [product, book] = await Promise.all([
    client.getPublicProduct({ product_id: 'BTC-USD' }),
    client.getPublicProductBook({ product_id: 'BTC-USD', limit: 5 }),
  ]);

  console.log('Coinbase BTC-USD:', {
    price: product.price,
    volume24h: product.volume_24h,
    bestBid: book.pricebook.bids[0],
    bestAsk: book.pricebook.asks[0],
  });
}

main().catch((err: unknown) => {
  console.error('Coinbase market-data example failed:', err);
  process.exitCode = 1;
});
