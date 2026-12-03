# TriageLink

Offline Nokia Student Network Challenge demo for civilian utility operations. During a storm, three synthetic substation reports share one degraded connection. The demo compares arrival-order full reports with urgency-first compact summaries, then delivers retained evidence.

## Demo

Download or clone this branch and open `triagelink/index.html` in a browser. No installation or API key is required. Select a connection and press **Play storm replay**. The fault alert becomes actionable when its summary reaches the dashboard. The operator can acknowledge it separately from evidence delivery.

| Synthetic link | Arrival order | Urgency first |
| --- | ---: | ---: |
| Congested | 19 s | 3 s |
| Temporary outage | 21 s | 9 s |

Both approaches use the same timeline, payloads, and link capacity. Two changes contribute to the difference: urgent reports move ahead of routine traffic, and summaries arrive ahead of the original evidence. The outage stops all delivery until recovery. The simulation demonstrates queueing and acknowledgment with fixed synthetic urgency and confidence scores. A trained model and Nokia Quality on Demand integration are future pilot work.

## Test

From the repository root, run `node triagelink/test.cjs` with Node.js 18 or later. Checks cover alert timing, deferred evidence, zero delivery during an outage, and completion after recovery.
