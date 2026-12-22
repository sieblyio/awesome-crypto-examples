import { WebsocketClient } from '@siebly/hyperliquid-api';

/**
 * Stream live Hyperliquid BTC L2 order book snapshots and trades using @siebly/hyperliquid-api.
 *
 * Run with:
 *   npx ts-node src/exchanges/hyperliquid/websockets/stream-l2-book-and-trades.ts
 */
async function main(): Promise<void> {
  const wsClient = new WebsocketClient();

  wsClient.on('open', (data) => {
    console.log('WebSocket connected:', data.wsKey);
  });

  wsClient.on('message', (message) => {
    console.log('Message:', JSON.stringify(message).slice(0, 240));
  });

  wsClient.on('exception', (err) => {
    console.error('WebSocket exception:', err);
  });

  await wsClient.subscribe([
    { type: 'l2Book', coin: 'BTC' },
    { type: 'trades', coin: 'BTC' },
  ]);
}

main().catch((err: unknown) => {
  console.error('Hyperliquid WebSocket example failed:', err);
  process.exitCode = 1;
});
