import test from 'node:test';
import assert from 'node:assert/strict';

import { scoreActivity } from '../src/demo.mjs';

test('rejected watchlist events do not consume the one-event cap', () => {
  const result = scoreActivity({
    campaignId: 'demo-ugt-activity-mining',
    accountId: 'wallet-demo-123',
    events: [
      {
        eventId: 'evt-watchlist-risk-missing',
        type: 'watchlist_reviewed',
        occurredAt: '2026-05-01T14:00:00.000Z',
        source: 'market',
        confidence: 0.95,
        metadata: {
          reviewDepth: 4,
          riskAcknowledged: false
        }
      },
      {
        eventId: 'evt-watchlist-too-shallow',
        type: 'watchlist_reviewed',
        occurredAt: '2026-05-01T14:05:00.000Z',
        source: 'market',
        confidence: 0.95,
        metadata: {
          reviewDepth: 1,
          riskAcknowledged: true
        }
      },
      {
        eventId: 'evt-watchlist-accepted',
        type: 'watchlist_reviewed',
        occurredAt: '2026-05-01T14:10:00.000Z',
        source: 'market',
        confidence: 0.95,
        metadata: {
          reviewDepth: 4,
          riskAcknowledged: true
        }
      }
    ]
  });

  assert.equal(result.acceptedEvents, 1);
  assert.deepEqual(result.signals, ['watchlist_reviewed:market']);
  assert.deepEqual(result.warnings, [
    'watchlist_review_missing_risk_ack:evt-watchlist-risk-missing',
    'watchlist_review_too_shallow:evt-watchlist-too-shallow'
  ]);
});
