import * as KeetaNet from '@keetanetwork/keetanet-client';

export type KeetaNetwork = 'test' | 'main';

export function createRandomAccount() {
  const seed = KeetaNet.lib.Account.generateRandomSeed({ asString: true });
  const account = KeetaNet.lib.Account.fromSeed(seed, 0);

  return { seed, account };
}

export function createUserClient(network: KeetaNetwork, account: unknown) {
  return KeetaNet.UserClient.fromNetwork(network, account as never);
}

export async function getChainSummary(network: KeetaNetwork = 'test') {
  const { seed, account } = createRandomAccount();
  const client = createUserClient(network, account);
  const chain = await client.chain();

  return {
    seed,
    address: account.publicKeyString.toString(),
    chain,
  };
}

export { KeetaNet };
