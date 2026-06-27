// Real StellarWalletsKit integration
// @creit.tech/stellar-wallets-kit is installed in package.json

import {
  StellarWalletsKit,
  WalletNetwork,
  allowAllModules,
  FREIGHTER_ID,
  ALBEDO_ID,
  XBULL_ID,
  LOBSTR_ID,
} from "@creit.tech/stellar-wallets-kit";

let kit: StellarWalletsKit | null = null;

export function getWalletsKit(): StellarWalletsKit {
  if (!kit) {
    kit = new StellarWalletsKit({
      network: WalletNetwork.TESTNET,
      selectedWalletId: FREIGHTER_ID,
      modules: allowAllModules(),
    });
  }
  return kit;
}

export async function connectWallet(walletId: string): Promise<string> {
  const walletsKit = getWalletsKit();

  // Set the selected wallet
  await walletsKit.setWallet(walletId);

  // Open connect modal and wait for connection
  return new Promise((resolve, reject) => {
    walletsKit.openModal({
      onWalletSelected: async (option) => {
        try {
          walletsKit.setWallet(option.id);
          const { address } = await walletsKit.getAddress();
          resolve(address);
        } catch (e) {
          reject(new Error("Wallet connection failed: " + String(e)));
        }
      },
      onClosed: () => {
        reject(new Error("Wallet modal closed by user"));
      },
    });
  });
}

export async function getUserPublicKey(): Promise<string> {
  try {
    const walletsKit = getWalletsKit();
    const { address } = await walletsKit.getAddress();
    return address;
  } catch (error) {
    throw new Error("Failed to get public key: " + String(error));
  }
}

export async function signTransaction(
  xdr: string,
  networkPassphrase: string = "Test SDF Network ; September 2015"
): Promise<string> {
  try {
    const walletsKit = getWalletsKit();
    const address = await getUserPublicKey();
    const { signedTxXdr } = await walletsKit.signTransaction(xdr, {
      address,
      networkPassphrase,
    });
    return signedTxXdr;
  } catch (error) {
    throw new Error("Failed to sign transaction: " + String(error));
  }
}
