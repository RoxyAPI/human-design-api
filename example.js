import { createRoxy } from '@roxyapi/sdk';

const roxy = createRoxy(process.env.ROXY_API_KEY);

/**
 * Human Design API: full bodygraph with type, authority, profile, centers,
 * channels, and gate activations. No coordinates needed, only the birth instant.
 */
async function main() {
  const { data, error } = await roxy.humanDesign.generateBodygraph({
    body: {
      date: '1990-07-15',
      time: '13:00:00',
      timezone: 'America/New_York',
    },
  });

  if (error) throw new Error(error.error);

  console.log(`Type: ${data.type} | Strategy: ${data.strategy}`);
  console.log(`Authority: ${data.authority}`);
  console.log(`Profile: ${data.profile} | Definition: ${data.definition}`);
  console.log(`Incarnation cross: ${data.incarnationCross.name}`);

  const defined = data.centers.filter(c => c.defined).map(c => c.name);
  console.log(`Defined centers: ${defined.join(', ')}`);

  console.log('\nDefined channels:');
  for (const ch of data.channels) {
    console.log(`  ${ch.gateA}-${ch.gateB} ${ch.name} (${ch.circuit})`);
  }

  console.log('\nFirst 5 activations:');
  for (const g of data.gates.slice(0, 5)) {
    console.log(`  [${g.side}] ${g.planet}: gate ${g.gate}.${g.line} ${g.gateName}`);
  }
}

main().catch(console.error);
