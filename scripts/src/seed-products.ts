import { getUncachableStripeClient } from './stripeClient';

const plans = [
  { name: '1 Month', description: 'Kick things off. No commitment required.', amount: 21000, key: '1month' },
  { name: '3 Months', description: 'Build the habit. Full access included.', amount: 52500, key: '3months' },
  { name: '6 Months', description: 'Serious commitment, serious results.', amount: 94500, key: '6months' },
  { name: '1 Year', description: 'Go all in. Maximum savings, maximum gains.', amount: 157500, key: '1year' },
];

async function seedProducts() {
  const stripe = await getUncachableStripeClient();
  console.log('Seeding Desert Hawk Gym plans to Stripe...\n');

  for (const plan of plans) {
    const existing = await stripe.products.search({
      query: `name:'${plan.name}' AND active:'true'`,
    });

    if (existing.data.length > 0) {
      console.log(`✓ "${plan.name}" already exists (${existing.data[0].id})`);
      const prices = await stripe.prices.list({ product: existing.data[0].id, active: true });
      for (const p of prices.data) {
        console.log(`  Price: ${p.id} — ${p.unit_amount} ${p.currency?.toUpperCase()}`);
      }
      continue;
    }

    const product = await stripe.products.create({
      name: plan.name,
      description: plan.description,
      metadata: { plan_key: plan.key, gym: 'desert-hawk' },
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: plan.amount,
      currency: 'aed',
    });

    console.log(`✓ Created "${plan.name}" — Price ID: ${price.id} (${plan.amount / 100} AED)`);
  }

  console.log('\nDone! Stripe plans are ready.');
}

seedProducts().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
