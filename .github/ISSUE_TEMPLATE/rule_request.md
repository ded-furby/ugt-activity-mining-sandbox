---
name: Rule request
about: Suggest a useful-action rule for UGT activity mining
title: "[Rule] "
labels: enhancement
assignees: ""
---

## Activity type

Describe the game, marketplace, NFT, developer, quest, or community action.

## Why is it useful?

Explain why this is a real ecosystem contribution instead of empty engagement.

## Current feedback routes

Latest builder feedback release:
https://github.com/huzheyu93-afk/ugt-activity-mining-sandbox/releases/tag/v0.1.1-builder-feedback-watchlist

Builder feedback route:
https://www.binergy.io/ugt-ecosystem-mining?utm_source=github&utm_medium=issue_template&utm_campaign=soft_launch_developer_feedback_202606&utm_content=ugt_rule_template

Market/watchlist review route:
https://www.binergy.io/market?utm_source=github&utm_medium=issue_template&utm_campaign=soft_launch_trading_watch_202606&utm_content=ugt_rule_template

## Example event

```json
{
  "eventId": "evt-demo",
  "type": "partner_quest_completed",
  "ruleId": "partner-demo",
  "occurredAt": "2026-05-01T10:00:00.000Z",
  "source": "partner",
  "confidence": 0.9
}
```

## Risk boundary

Confirm the rule does not promise token value, income, allocation, yield, or guaranteed reward.

- [ ] This rule does not request deposits, trades, private wallet data, or production credentials.
- [ ] This rule is about product feedback, watchlist/risk-copy clarity, or anti-abuse logic only.
