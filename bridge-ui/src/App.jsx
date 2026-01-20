import { useState } from "react";
import { ethers } from "ethers";
import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";

const IBT_ETH_ADDRESS = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";

const IBT_ABI = [
  "function burn(address from, uint256 amount) external",
];

export default function App() {
  const [ethAddress, setEthAddress] = useState(null);
  const [ethSigner, setEthSigner] = useState(null);

  const suiAccount = useCurrentAccount();

  async function connectMetaMask() {
    if (!window.ethereum) {
      alert("MetaMask not installed");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();

    setEthSigner(signer);
    setEthAddress(await signer.getAddress());
  }

  async function burnOnEthereum() {
    try {
      const ibt = new ethers.Contract(
        IBT_ETH_ADDRESS,
        IBT_ABI,
        ethSigner
      );

      const tx = await ibt.burn(
        ethAddress,
        ethers.parseUnits("10", 18)
      );

      await tx.wait();
      alert("Burned 10 IBT on Ethereum");
    } catch (err) {
      alert("Ethereum burn failed:\n" + err.message);
    }
  }

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>IBT Bridge</h1>

      <hr />

      <h2>Ethereum Wallet</h2>

      {!ethAddress ? (
        <button onClick={connectMetaMask}>
          Connect MetaMask
        </button>
      ) : (
        <>
          <p>Connected ETH: {ethAddress}</p>

          <button onClick={burnOnEthereum}>
            Burn 10 IBT on Ethereum
          </button>
        </>
      )}

      <hr />

      <h2>Sui Wallet</h2>
      <ConnectButton />
      {suiAccount && (
        <p>Connected SUI: {suiAccount.address}</p>
      )}

      <hr />
    </div>
  );
}
