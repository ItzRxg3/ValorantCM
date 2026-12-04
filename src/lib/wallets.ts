import qrcode from "qrcode-generator";

export interface Wallet {
  id: "trc20" | "evm" | "sol";
  network: string;
  address: string;
}

/** Donation addresses. Checksums verified: TRON base58check, EVM EIP-55, Solana 32-byte key. */
export const WALLETS: Wallet[] = [
  { id: "trc20", network: "TRC20", address: "TWDzGHG48RTyoiD8pd6v2if5e5VEotJNgU" },
  { id: "evm", network: "EVM", address: "0x017c46f049C87819d515BFF8B45c618b15D48174" },
  { id: "sol", network: "Solana", address: "FBfUT1xN1aC9RMMXM36MoWWeyqTtvcsnpTmB8Eukw4Jx" },
];

/** QR modules as one SVG path, plus its size in modules (quiet zone included). */
export function qrPath(text: string, quiet = 2): { d: string; size: number } {
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.isDark(r, c)) continue;
      // merge horizontal runs into one rect
      let len = 1;
      while (c + len < n && qr.isDark(r, c + len)) len++;
      d += `M${c + quiet} ${r + quiet}h${len}v1h-${len}z`;
      c += len - 1;
    }
  }
  return { d, size: n + quiet * 2 };
}
