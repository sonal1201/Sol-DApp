import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import React, { useState } from "react";

export const Airdrop = () => {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [showPublicKey, setShowPublicKey] = useState(false);
  const [amount,setAmount] = useState(Number);

  const togglePublicKey = () => {
    setShowPublicKey((prev) => !prev);
  };

  async function sendAirdrop() {
    alert(`Send ${amount} SOL`);
    await connection.requestAirdrop(wallet.publicKey, amount*1000000000);
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-700 to-purple-400 px-4">
      <div className="bg-white text-black rounded-3xl shadow-2xl w-full max-w-md p-8 relative">
        <h2 className="text-2xl font-bold font-serif text-center mb-6">
          AIRDROP SOL
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          <WalletMultiButton />
          <WalletDisconnectButton />
        </div>

        <div className="flex gap-3 mb-6">
          <input
          onChange={(e)=>setAmount(e.target.value)}
            type="number"
            min="0"
            placeholder="Amount"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={sendAirdrop}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
          >
            Send SOL
          </button>
        </div>

        {wallet.connected && showPublicKey && wallet.publicKey && (
          <div className="bg-gray-100 text-sm text-center text-gray-800 rounded mb-4">
            {wallet.publicKey.toBase58()}
          </div>
        )}

        {wallet.connected && (
          <button
            onClick={togglePublicKey}
            className="w-full py-2 text-sm text-purple-700 border border-purple-500 rounded-md hover:bg-purple-100 transition"
          >
            {showPublicKey ? "Hide Public Key" : "Show Public Key"}
          </button>
        )}
      </div>
    </div>
  );
};
