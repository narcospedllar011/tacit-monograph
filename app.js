(() => {
  "use strict";

  // 1. Interactive SVG Architecture Topology Inspector
  const ZONE_DATA = {
    btc: {
      kicker: "ACTIVE SUBSYSTEM · 01",
      title: "Bitcoin Metaprotocol & Secret Sats (SPEC.md §2–§3)",
      detail:
        'Commit/reveal P2TR script-path envelopes (0x01) hide values in secp256k1 Pedersen commitments (C = v·H + r·G) with 64-bit Bulletproofs+ and BIP-340 Schnorr excess kernels. Deterministic indexers validate state from Bitcoin data alone alongside native AMM pools, T_CBTC_LOCKs, and the Halo2/BabyJubJub Secret Sats shielded pool.',
      anchor: "Anchor: BTC #948,242 / #967,040",
      linkText: "Open SPEC.md §3",
      linkHref: "https://github.com/src-company/tacit/blob/main/SPEC.md#3-the-bitcoin-metaprotocol"
    },
    reflection: {
      kicker: "ACTIVE SUBSYSTEM · 03",
      title: "Zero-Knowledge Reflection Between Chains (SPEC.md §6)",
      detail:
        "Zero multisig, federation, or signer set. BTC → ETH: full-PoW BitcoinLightRelay feeds an SP1 reflection guest folding Taproot envelopes into indexed Merkle trees accepted after 24 confirmations (0x2B Burn + 0x39 Fast Lane). ETH → BTC: sp1-helios proves finalized pool storage, verified recursively inside the Bitcoin SP1 guest.",
      anchor: "Relay: 0x20A6ddc2…FDd19D0 (24 confs)",
      linkText: "Open SPEC.md §6",
      linkHref: "https://github.com/src-company/tacit/blob/main/SPEC.md#6-reflection-and-the-bridge"
    },
    pool: {
      kicker: "ACTIVE SUBSYSTEM · 02",
      title: "Ethereum ConfidentialPool & TacitEvmPool (SPEC.md §4–§5)",
      detail:
        "Immutable CreateX contract (no proxy, pause, or admin exit lock) holding depth-32 keccak note, lock, and CDP trees. Every state transition settles up to 256 ops under one SP1 proof (PROGRAM_VKEY), sharing AMM reserves with TacitPublicAmm while powering cBTC, cUSD CDPs, wTAC farms, and gasless TacitRelayer ops.",
      anchor: "Pool: 0x000000000Ed1…56F7febFC",
      linkText: "Open SPEC.md §4–§5",
      linkHref: "https://github.com/src-company/tacit/blob/main/SPEC.md#4-the-confidential-pool-notes-and-state"
    },
    rollup: {
      kicker: "ACTIVE SUBSYSTEM · 04",
      title: "The Tacit Chain ZK-Rollup (docs/TACIT-BLOCKS.md)",
      detail:
        "Ownerless single-asset validity rollup settled on Ethereum (TacitBlocks + TacitSeats 1,000 TAC bond + forced inclusion queue). Payers generate Halo2-KZG spend proofs on-device with hybrid ML-KEM-768 memos; leaders aggregate blocks in SP1 (1 Groth16 proof) while 0.002 TAC / 0.1% fees raise share value (pool+V)/(shares+V).",
      anchor: "TacitBlocks: 0x00000000000a…5f84e6c",
      linkText: "Open TACIT-BLOCKS.md",
      linkHref: "https://github.com/src-company/tacit/blob/main/docs/TACIT-BLOCKS.md"
    }
  };

  const zones = Array.from(document.querySelectorAll(".svg-zone[data-zone]"));
  const inspKicker = document.getElementById("insp-kicker");
  const inspTitle = document.getElementById("insp-title");
  const inspDetail = document.getElementById("insp-detail");
  const inspAnchor = document.getElementById("insp-anchor");
  const inspLink = document.getElementById("insp-link");

  function selectZone(key) {
    const info = ZONE_DATA[key];
    if (!info) return;
    zones.forEach((z) => {
      z.setAttribute("data-active", z.dataset.zone === key ? "true" : "false");
    });
    if (inspKicker) inspKicker.textContent = info.kicker;
    if (inspTitle) inspTitle.textContent = info.title;
    if (inspDetail) inspDetail.textContent = info.detail;
    if (inspAnchor) inspAnchor.textContent = info.anchor;
    if (inspLink) {
      inspLink.textContent = info.linkText;
      inspLink.href = info.linkHref;
    }
  }

  zones.forEach((zone) => {
    zone.addEventListener("click", () => selectZone(zone.dataset.zone));
    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectZone(zone.dataset.zone);
      }
    });
  });

  // 2. Accessible Cross-Chain Lifecycle Stepper (ARIA Tablist + Arrow Keys)
  const tabs = Array.from(document.querySelectorAll('.stepper-tab[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('.stepper-panel[role="tabpanel"]'));

  function activateTab(nextTab, focusTab = false) {
    tabs.forEach((tab) => {
      const isSelected = tab === nextTab;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
      tab.tabIndex = isSelected ? 0 : -1;
      if (isSelected && focusTab) tab.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== nextTab.getAttribute("aria-controls");
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab, false));
    tab.addEventListener("keydown", (e) => {
      let targetIdx = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        targetIdx = (index + 1) % tabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        targetIdx = (index - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") {
        targetIdx = 0;
      } else if (e.key === "End") {
        targetIdx = tabs.length - 1;
      }
      if (targetIdx !== null) {
        e.preventDefault();
        activateTab(tabs[targetIdx], true);
      }
    });
  });

  // 3. Mainnet Contract Directory Category Filter
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const contractRows = Array.from(document.querySelectorAll(".contract-row[data-category]"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      contractRows.forEach((row) => {
        row.hidden = filter !== "all" && row.dataset.category !== filter;
      });
    });
  });

  // 4. One-Click Address Copy with Accessible Feedback
  const copyBtns = Array.from(document.querySelectorAll(".copy-btn[data-copy]"));
  copyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        const prev = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = prev;
        }, 1400);
      } catch (_) {
        btn.textContent = "Error";
      }
    });
  });
})();
