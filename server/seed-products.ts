import { getUncachableStripeClient } from './stripeClient';

async function createProducts() {
  const stripe = await getUncachableStripeClient();

  console.log('Creating coaching service products...');

  const personalCoaching = await stripe.products.create({
    name: 'Personal Coaching',
    description: 'One-on-one coaching with personalized attention, technique refinement, and career guidance',
    metadata: {
      serviceType: 'subscription',
      features: JSON.stringify([
        'Weekly 1-hour sessions',
        'Personalized feedback',
        'Career guidance',
        'Scene preparation'
      ])
    }
  });
  console.log('Created product:', personalCoaching.id, personalCoaching.name);

  const monthly6moPrice = await stripe.prices.create({
    product: personalCoaching.id,
    unit_amount: 10000,
    currency: 'usd',
    recurring: { interval: 'month', interval_count: 6 },
    metadata: {
      displayName: '6-Month Plan',
      savings: 'Save 17%'
    }
  });
  console.log('Created price:', monthly6moPrice.id, '$100/6 months');

  const yearlyPrice = await stripe.prices.create({
    product: personalCoaching.id,
    unit_amount: 20000,
    currency: 'usd',
    recurring: { interval: 'year' },
    metadata: {
      displayName: 'Annual Plan',
      savings: 'Save 33%'
    }
  });
  console.log('Created price:', yearlyPrice.id, '$200/year');

  const groupCoaching = await stripe.products.create({
    name: 'Group Coaching',
    description: 'Collaborative learning environment with peer feedback and ensemble work',
    metadata: {
      serviceType: 'one-time',
      features: JSON.stringify([
        '2-hour weekly sessions',
        'Small group dynamics',
        'Peer feedback',
        'Scene study'
      ])
    }
  });
  console.log('Created product:', groupCoaching.id, groupCoaching.name);

  const groupPrice = await stripe.prices.create({
    product: groupCoaching.id,
    unit_amount: 3500,
    currency: 'usd',
    metadata: {
      displayName: 'Per Session'
    }
  });
  console.log('Created price:', groupPrice.id, '$35 per session');

  const auditionPrep = await stripe.products.create({
    name: 'Audition Preparation',
    description: 'Focused preparation for upcoming auditions with material selection and performance coaching',
    metadata: {
      serviceType: 'one-time',
      features: JSON.stringify([
        'Material selection',
        'Character development',
        'Performance coaching',
        'Mock auditions'
      ])
    }
  });
  console.log('Created product:', auditionPrep.id, auditionPrep.name);

  const auditionPrice = await stripe.prices.create({
    product: auditionPrep.id,
    unit_amount: 3500,
    currency: 'usd',
    metadata: {
      displayName: 'Per Session'
    }
  });
  console.log('Created price:', auditionPrice.id, '$35 per session');

  const sceneWork = await stripe.products.create({
    name: 'Premium Scene Work',
    description: 'Professional scene recording with HD video for your portfolio and showreel',
    metadata: {
      serviceType: 'one-time',
      isPremium: 'true',
      features: JSON.stringify([
        'HD video recording',
        'Professional editing',
        'Portfolio-ready content',
        'Showreel material'
      ])
    }
  });
  console.log('Created product:', sceneWork.id, sceneWork.name);

  const scenePrice = await stripe.prices.create({
    product: sceneWork.id,
    unit_amount: 10000,
    currency: 'usd',
    metadata: {
      displayName: 'Per Session',
      premium: 'true'
    }
  });
  console.log('Created price:', scenePrice.id, '$100 per session');

  console.log('\n✅ All products and prices created successfully!');
  console.log('Webhooks will automatically sync these to your local database.');
}

createProducts().catch(console.error);
