# Tacit V1 — Definitive One-Page Technical Explainer

An open-source, self-contained single-page technical monograph explaining **Tacit V1**—confidential assets and native DeFi on Bitcoin inside Taproot witness envelopes, bridged without multisigs or signers via SP1 zero-knowledge reflection to Ethereum's immutable `ConfidentialPool` and the **Tacit Chain** ZK-rollup.

Built for **[poidh Base Bounty #1578 — Build the Definitive One-Page Tacit Explainer](https://poidh.xyz/base/bounty/1578)** under the [MIT License](./LICENSE).

---

## Prioritized Primary Sources

Every cryptographic primitive, opcode byte, settlement rule, verifying key, and contract address on this page was cross-checked directly against Tacit's normative V1 specifications (never secondary summaries):

1. **[`SPEC.md`](https://github.com/src-company/tacit/blob/main/SPEC.md)** — Normative V1 specification governing secp256k1 Pedersen commitments (`C = v·H + r·G`, NUMS `H` from `SHA-256("tacit-generator-H-v1")`), Bulletproofs+ range proofs, BIP-340 Schnorr excess kernels, Taproot `0x01` commit/reveal envelopes (§2–§3), the experimental Halo2/BabyJubJub `Secret Sats` shielded pool (§3.10), `ConfidentialPool` Merkle/nullifier state & SP1 `settle` batches (§4–§5), bidirectional PoW + `sp1-helios` ZK reflection (§6), 2-of-5 governed periphery bounds (§7.2), opt-in deployment lineage (§8), and Bitcoin covenant placeholders (§10).
2. **[`docs/DEPLOYMENTS.md`](https://github.com/src-company/tacit/blob/main/docs/DEPLOYMENTS.md)** & **[`SECURITY.md`](https://github.com/src-company/tacit/blob/main/SECURITY.md)** — Canonical CreateX mainnet deployment registry (live since `2026-09-18`, block `25,998,736`), pinned SP1 verifying keys, real settled cross-chain transaction hashes, `TacitEvmPool` multichain deployments, and audit history.
3. **[`docs/TACIT-BLOCKS.md`](https://github.com/src-company/tacit/blob/main/docs/TACIT-BLOCKS.md)** — Specification for the Tacit Chain single-asset validity rollup (`TacitBlocks` + `TacitSeats`), client-side Halo2 spend proofs, hybrid post-quantum `ML-KEM-768 + secp256k1` memos, SP1 random-linear-combination block proofs, and `(pool + V) / (shares + V)` share appreciation.
4. **[`docs/TAC.md`](https://github.com/src-company/tacit/blob/main/docs/TAC.md)**, **[`docs/AMM.md`](https://github.com/src-company/tacit/blob/main/docs/AMM.md)**, **[`whitepaper/WHITEPAPER.md`](https://github.com/src-company/tacit/blob/main/whitepaper/WHITEPAPER.md)** ([`tacit.finance/tacit-v1`](https://tacit.finance/tacit-v1)), and **[`tacit.finance/verify.html`](https://tacit.finance/verify.html)** — Fixed `21,000,000 TAC` Bitcoin `T_CETCH` genesis (`#948,242`), gasless `TacitGasRelay`, `TacVault` (`TACD`/`TACE`), immutable `TacBuyback`, and shared public/private AMM reserves.

---

## Design Choices That Kept It Concise & Scannable

- **Swiss-Technical Archival Monograph Craft:** Uses CSS `:root` design tokens aligned with `tacit.finance`'s archival vellum paper (`#faf6ea` / `#f2ebd4`), carbon ink (`#141311`), and `Instrument Serif` + `Schibsted Grotesk` + `IBM Plex Mono` typography—organizing dense cryptography into razor-sharp ledger grids rather than multi-page docs or marketing fluff.
- **Progressive Interactive Compression:** Places an interactive **Four-Zone SVG Topology Map** above the fold with a live subsystem inspector, pairs a 5-step ARIA-accessible **Cross-Chain Note Lifecycle Stepper** with real Etherscan/Mempool proof transactions, and uses category filters + `<details>` drawers for the 19-contract mainnet directory and pinned SP1 verifying keys.
- **Explicit Visibility & Trust Honesty:** Dedicates a side-by-side **Cryptographically Hidden vs. Publicly Observable** matrix alongside four explicit trust-boundary notes covering the 2-of-5 timelocked `CollateralEngine` periphery vs. immutable core, economic `1.5× wstETH` `cBTC` custody prior to Bitcoin covenants, and the 24-confirmation reflection window.

---

## Running Locally or Deploying

No build step, bundler, or server runtime is required. All asset paths (`./styles.css`, `./app.js`, `./og-1578.png`) are relative so the bundle works offline from disk or hosted on GitHub Pages / IPFS:

```bash
python -m http.server 8080
# Open http://localhost:8080
```

## Bundle Contents

- `index.html` — Self-contained single-page technical explainer with inline vector diagrams & Open Graph tags
- `styles.css` — Tokenized Swiss-technical stylesheet (`:focus-visible`, `overflow-x: clip`, `prefers-reduced-motion`)
- `app.js` — Progressive-enhancement interactivity (SVG zone inspector, ARIA tab stepper, contract filter, copy buttons)
- `og-1578.png` — Custom `1200×630` Open Graph card referencing `poidh Base Bounty #1578`
- `preview-1578.png` / `preview-full-1578.png` — `1440×960` viewport and full-page Playwright verification captures
- `LICENSE` — MIT License
