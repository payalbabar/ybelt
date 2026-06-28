import { StellarWalletsKit, Networks } from "@creit.tech/stellar-wallets-kit";
import { FREIGHTER_ID, FreighterModule } from "@creit.tech/stellar-wallets-kit/modules/freighter";
import { ALBEDO_ID, AlbedoModule } from "@creit.tech/stellar-wallets-kit/modules/albedo";
import { XBULL_ID, xBullModule } from "@creit.tech/stellar-wallets-kit/modules/xbull";
import { LOBSTR_ID, LobstrModule } from "@creit.tech/stellar-wallets-kit/modules/lobstr";

let initialized = false;

export function initKit() {
  if (!initialized) {
    StellarWalletsKit.init({
      network: Networks.TESTNET,
      selectedWalletId: FREIGHTER_ID,
      modules: [
        new FreighterModule(),
        new AlbedoModule(),
        new xBullModule(),
        new LobstrModule(),
      ],
    });
    initialized = true;
  }
}

export async function connectWallet(walletId: string): Promise<string> {
  initKit();
  if (walletId) {
    StellarWalletsKit.setWallet(walletId);
  }
  const { address } = await StellarWalletsKit.getAddress();
  return address;
}

export async function getUserPublicKey(): Promise<string> {
  initKit();
  try {
    const { address } = await StellarWalletsKit.getAddress();
    return address;
  } catch (error) {
    throw new Error("Failed to get public key: " + String(error));
  }
}

export async function signTransaction(
  xdr: string,
  networkPassphrase: string = "Test SDF Network ; September 2015"
): Promise<string> {
  initKit();
  try {
    const address = await getUserPublicKey();
    const { signedTxXdr } = await StellarWalletsKit.signTransaction(xdr, {
      address,
      networkPassphrase,
    });
    return signedTxXdr;
  } catch (error) {
    throw new Error("Failed to sign transaction: " + String(error));
  }
}
