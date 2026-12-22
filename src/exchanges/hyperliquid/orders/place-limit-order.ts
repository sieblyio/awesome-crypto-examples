import { RestClient, SubmitLimitOrderRequest } from '@siebly/hyperliquid-api';

/**
 * Submit a typed limit order on Hyperliquid testnet using @siebly/hyperliquid-api.
 *
 * Security note:
 * - Use a dedicated Hyperliquid API (agent) wallet rather than your master wallet private key.
 * - Grant only the minimum permissions required for your workflow, and apply strict IP whitelists
 *   where supported on any exchange accounts you connect.
 *
 * Run with:
 *   HL_PRIVATE_KEY="0x..." HL_ACCOUNT_ADDRESS="0x..." npx ts-node src/exchanges/hyperliquid/orders/place-limit-order.ts
 */
async function main(): Promise<void> {
  const privateKey = process.env.HL_PRIVATE_KEY;
  const accountAddress = process.env.HL_ACCOUNT_ADDRESS;

  if (!privateKey) {
    throw new Error(
      'Missing HL_PRIVATE_KEY environment variable (use a testnet API wallet key).',
    );
  }

  const client = new RestClient({
    testnet: true,
    privateKey,
    accountAddress,
  });

  const order: SubmitLimitOrderRequest = {
    symbol: 'BTC',
    side: 'buy',
    price: '50000',
    size: '0.001',
    timeInForce: 'GTC',
    postOnly: true,
  };

  const response = await client.submitLimitOrder(order);
  console.log('Order response:', JSON.stringify(response, null, 2));
}

main().catch((err: unknown) => {
  console.error('Hyperliquid limit order example failed:', err);
  process.exitCode = 1;
});
