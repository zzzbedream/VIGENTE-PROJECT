import type { LandingCopy } from "./types";

export const en: LandingCopy = {
  meta: {
    title: "Vigente Protocol · Dollar credit backed by digital bonds",
    description:
      "A lending engine on the Stellar network for Latin American fintechs, digital wallets and treasuries. On testnet, with no external audit yet.",
  },
  a11y: {
    skip: "Skip to content",
    languages: "Language",
    theme: "Switch between light and dark mode",
    home: "Vigente Protocol, home",
    newTab: "opens in a new tab",
  },
  cta: { full: "Request a 20-minute call", short: "20-minute call" },
  hero: {
    status: "On testnet · No external audit · Not open to the public",
    title: "Dollar credit backed by digital bonds for your platform.",
    lead: "A lending engine on the Stellar network. Your clients lock government bonds as collateral, borrow digital dollars for a few days, and get their bonds back on repayment.",
    audience:
      "Built for Latin American fintechs, digital wallets, treasuries and payment operators. Not a consumer app.",
    evidence: "See the evidence",
  },
  when: {
    title: "Your client needs dollars for a few days, not to sell its bonds",
    body: "A business on your platform holds its cash in digital government bonds (today, Mexican CETES) and needs dollars for a payment a few days away. Selling the bond means converting currency twice: on the way out and on the way back. With Vigente it locks the bond as collateral, borrows digital dollars (USDC, a dollar-pegged digital currency) and gets the bond back on repayment.",
    figures: [
      { value: "US$ 3.56 B", label: "in tokenized real-world assets on Stellar" },
      { value: "~0.1%", label: "was working as credit collateral" },
    ],
    scale: "To scale: the bar is the total; the mark is that 0.1%.",
    source: { label: "RedStone report, October 2026", proof: "report" },
  },
  moments: {
    title: "Four stages under public rules",
    intro:
      "Collateral stays inside a public contract on Stellar: an open program anyone can inspect. Vigente does not hold your clients' funds and does not lend its own capital.",
    steps: [
      {
        title: "Deposit",
        body: "Your client locks the digital bond in the contract as collateral.",
        links: [{ label: "See the 2,000 CETES deposit", proof: "deposit" }],
      },
      {
        title: "Check",
        body: "The contract reads the account's score, calculated from its Stellar history, and sets its limit: 60%, 75% or 85% of collateral value.",
        links: [],
      },
      {
        title: "Active loan",
        body: "The contract sends digital dollars (USDC) from the pool and holds the collateral.",
        links: [{ label: "See the 70 USDC loan", proof: "loan" }],
      },
      {
        title: "Repayment and withdrawal",
        body: "Once the dollars are repaid, the debt closes and your client withdraws the collateral. Repaying does not raise reputation yet.",
        links: [
          { label: "See repayment", proof: "repayment" },
          { label: "See withdrawal", proof: "withdrawal" },
        ],
      },
    ],
    note: "These are testnet transactions, with test CETES and test USDC.",
  },
  limit: {
    title: "The limit follows the borrower, not just the bond",
    body: "With the same collateral, each account gets a different limit from its score, from 0 to 1,000. Changing these tiers takes 48 hours of on-chain notice.",
    example: "Example with US$ 100,000 in digital CETES",
    score: "Account score",
    tiers: [
      { range: "Under 300", limit: "No credit" },
      { range: "300 to 549", limit: "Up to 60%" },
      { range: "550 to 799", limit: "Up to 75%" },
      { range: "800 to 1,000", limit: "Up to 85%" },
    ],
    active: "Active",
    loan: "How much your client borrows",
    of: "of",
    drop: "How far the bond falls in dollars",
    health: "Loan health",
    limitMark: "limit 100",
    states: {
      none: "No loan",
      healthy: "Healthy",
      near: "Near the limit",
      liquidatable: "Can be liquidated",
    },
    falls:
      "If the bond is worth less in dollars, for example because the peso weakens, health drops. Below 100, the loan can be liquidated.",
    liquidation: {
      q: "What does a liquidation cost?",
      a: "Any third party can repay up to half the debt per call and receive collateral for that value plus 6.4%. It costs your client 8%: the remaining 1.6% stays in the protocol.",
    },
    proof: { label: "See the tier proof, 85 to 75", proof: "tiers" },
  },
  evidence: {
    title: "What you can verify today and what is still missing",
    doneTitle: "Verified on testnet",
    done: [
      {
        title: "Withdrawal while paused.",
        body: "We paused the contract and, twenty seconds later, the user still withdrew the remaining 800 XLM.",
        links: [
          { label: "See pause", proof: "pause" },
          { label: "See withdrawal", proof: "pausedWithdrawal" },
        ],
      },
      {
        title: "Internal review published.",
        body: "Findings, closed and open, are in the repository.",
        links: [{ label: "Read the review", proof: "review" }],
      },
      {
        title: "Exact tiers.",
        body: "Two accounts with the same collateral got limits in an 85-to-75 ratio.",
        links: [{ label: "See the transactions", proof: "tiers" }],
      },
    ],
    missingTitle: "What is still missing",
    missing: [
      "An external security audit.",
      "A mainnet date: there is none.",
      "External users, and a platform confirming it needs this.",
      "Charging interest to the borrower: today the contract tracks principal only.",
      "Independent oracles: today our own service calculates and signs the score.",
    ],
  },
  pilot: {
    title: "What your platform brings and what Vigente brings",
    sides: [
      {
        title: "Your platform",
        body: "Client relationships, identity checks, the interface inside your product, and the bonds or accounts you want to test.",
      },
      {
        title: "Vigente Protocol",
        body: "The testnet contracts, the technical documentation and direct work from the people writing them.",
      },
    ],
    stepsTitle: "What a testnet pilot would look like",
    steps: [
      { title: "20-minute call", body: "We see whether it fits your clients." },
      {
        title: "Guided test",
        body: "We run deposit, limit, loan and withdrawal with test accounts.",
      },
      {
        title: "Joint decision",
        body: "We write down what is missing before real money moves, starting with an external audit.",
      },
    ],
  },
  contact: {
    title: "Request a 20-minute call",
    body: "We look together at whether the engine fits your clients. We reply by email.",
    who: {
      title: "Who we are",
      body: "Two people build Vigente from Chile. You talk directly to the ones writing the contract.",
    },
    faq: [
      {
        q: "Can anyone borrow today?",
        a: "No. It runs on testnet, and right now we only run evaluations with platforms.",
      },
      {
        q: "What rate does my client pay?",
        a: "None today: the contract does not charge the borrower interest yet. That is still to be built.",
      },
      {
        q: "Does repaying on time improve the limit?",
        a: "Not yet. The limit comes from the account's Stellar history.",
      },
      {
        q: "Has an external firm audited it?",
        a: "No. We publish our internal review, open findings included, and there will be no live use before an external audit.",
      },
    ],
    form: {
      name: "Name",
      company: "Company or platform",
      email: "Work email",
      assets: "What assets do your clients hold today? (optional)",
      assetsHint: "For example: digital CETES, a USDC treasury, Stellar accounts.",
      privacy: "We use this only to reply to you. To have it deleted, write to us.",
      sending: "Sending request…",
      sent: "We received your request. We will email you to set up the call.",
      failed: "We could not send your message. What you wrote is still here: try again or write to",
      errors: {
        name: "Enter your name.",
        company: "Enter your company or platform.",
        email: "Enter a valid email, like name@company.com.",
      },
    },
  },
  footer: {
    contract: "Contract on testnet",
    privacy: "No cookies: we count visits and clicks without storing personal data.",
    disclaimer:
      "This is an independent project, not affiliated with, sponsored or endorsed by the Stellar Development Foundation.",
  },
};
