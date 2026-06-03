# UGT Activity Mining Sandbox

A tiny open-source sandbox for modeling useful-action scoring in UGT ecosystem activity mining.

This is designed for Web3 game teams, marketplace builders, quest operators, and developer communities that want to describe contribution-based participation without promising token rewards, yield, airdrops, or income.

## Source

This open-source sandbox comes from Binergy's public UGT ecosystem work at https://www.binergy.io/ugt-ecosystem-mining?lng=en. It is published as a public reference so global game teams, marketplace builders, and community operators can model useful activity without exposing production wallet, custody, exchange, compliance, pricing, or customer systems.

## Start Here

If you build games, marketplaces, quests, wallet communities, or developer ecosystems, the best way to help is one concrete rule proposal.

- Latest June 2026 builder feedback release: https://github.com/huzheyu93-afk/ugt-activity-mining-sandbox/releases/tag/v0.1.1-builder-feedback-watchlist
- Start issue: https://github.com/huzheyu93-afk/ugt-activity-mining-sandbox/issues/1
- Good first issue: https://github.com/huzheyu93-afk/ugt-activity-mining-sandbox/issues/4
- Feedback prompt: https://github.com/huzheyu93-afk/ugt-activity-mining-sandbox/issues/3
- Seed discussion: https://github.com/huzheyu93-afk/ugt-activity-mining-sandbox/discussions/2
- Builder feedback route: https://www.binergy.io/ugt-ecosystem-mining?utm_source=github&utm_medium=oss&utm_campaign=soft_launch_developer_feedback_202606&utm_content=ugt_repo_readme
- Market/watchlist review route: https://www.binergy.io/market?utm_source=github&utm_medium=oss&utm_campaign=soft_launch_trading_watch_202606&utm_content=ugt_repo_readme

Useful question:

> Which useful action should count, and which anti-abuse cap should stop repeated low-quality activity?

Reviewers are asked for product feedback on action quality, watchlist/risk-copy clarity, and abuse limits. This repo does not ask for deposits, trades, token purchases, or private wallet data.

## What It Demonstrates

- Wallet-linked activity events
- Game, marketplace, NFT, developer, and community action types
- Watchlist review actions with explicit risk acknowledgement
- Duplicate and low-confidence checks
- Simple contribution scoring
- A one-accepted-event cap for `watchlist_reviewed` in the sample scorer
- Public-safe status output
- A CTA route back to the UGT ecosystem mining landing page

It does **not**:

- award tokens
- connect to production APIs
- handle wallet keys
- guarantee rewards
- calculate ROI
- provide financial advice

## Why Publish This

UGT mining should not be framed as spam-to-earn.

The useful version is:

> What real ecosystem action can be verified and recorded?

Good examples:

- wallet login
- game session completion
- marketplace order
- NFT check
- developer API test
- tutorial contribution
- partner quest completion

## Quick Start

```bash
npm install
npm run demo
```

Expected output:

```json
{
  "status": "ecosystem_contributor",
  "contributionScore": 100,
  "acceptedEvents": 7,
  "signals": [
    "wallet_login:wallet",
    "game_session_completed:game",
    "marketplace_order:marketplace",
    "watchlist_reviewed:market"
  ]
}
```

## Example

```bash
node src/demo.mjs examples/activity-events.json
```

## Live Product Context

This sandbox is inspired by Binergy's public UGT activity mining narrative:

- UGT ecosystem mining: https://www.binergy.io/ugt-ecosystem-mining?lng=en
- UGT marketplace: https://www.binergy.io/ugt-marketplace?lng=en
- Localized UGT/NFT video: https://www.binergy.io/marketing/ecosystem-video-series/05-ugt-nft-marketplace.html?lng=en
- Ecosystem map: https://www.binergy.io/ecosystem?lng=en

## Safe Copy

Use:

- useful-action mining
- activity-based contribution
- wallet-linked participation
- published campaign rules
- marketplace and game contribution

Avoid:

- guaranteed UGT income
- airdrop farm
- spam-to-earn
- guaranteed marketplace reward
- guaranteed token value
- passive ROI

## License

MIT
