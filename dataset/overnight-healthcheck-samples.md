# EQi12 overnight health-check transcript samples

**Date collected:** 2026-07-11 · **Host:** Beelink EQi12, Intel Core i3-1215U (6C/8T), 16 GB DDR4-3200, WD PC SN540 512 GB NVMe, 2 × Realtek GbE.
**License:** CC BY 4.0 (see repository `LICENSE`).

## What this is

A row-per-sample transcription of a long-running Docker health-check transcript: 150 samples, roughly one every 5 minutes, from 09:27:26 to 22:01:34 on 2026-07-11 (UTC−07:00). Each sample recorded an HTTP status, the number of healthy containers, running containers, total restarts and an error field. Every field value is copied verbatim from the source log; nothing was recomputed, rounded or interpolated.

This is a **third, distinct artifact** from the two already-published overnight datasets:

| Artifact | What it records |
|---|---|
| [`power/EQi12_Overnight_24h_Samples.csv`](../power/EQi12_Overnight_24h_Samples.csv) | Per-sample CPU, memory, disk and network counters (the resource view) |
| [`EQi12_long_stability_samples.csv`](EQi12_long_stability_samples.csv) | The 150 resource samples with citation keys and field dictionary |
| **This file** | The health-check verdict line itself — HTTP, healthy/running container counts, restarts, error (the watchdog view) |

## Verbatim source

[`power/EQi12_Overnight_24h_Run.log`](../power/EQi12_Overnight_24h_Run.log), lines `SAMPLE 1` … `SAMPLE 150`, preceded by a `START … TARGET_END …` header.

## Fields

| Column | Meaning |
|---|---|
| `sample_id` | Source sample number, 1–150, verbatim (contiguous, no gaps). |
| `timestamp` | Source timestamp with UTC−07:00 offset, verbatim. |
| `http_status` | `HTTP=` value from the source; `200` in all 150 rows. |
| `docker_healthy` | `HEALTHY=` value; `3` in all 150 rows. |
| `docker_running` | `RUNNING=` value; `3` in all 150 rows. |
| `restart_total` | `RESTARTS=` value; `0` in all 150 rows. |
| `error` | `ERROR=` value; empty in all 150 rows. Kept as an empty string, not filled in. |
| `source_file` | Repository-relative source path, added for traceability. |

## Cite

> Beelink EQi12 overnight health-check transcript samples (2026-07-11), `sohasteve-pixel/eqi12-measurement-data`, dataset `EQi12_overnight_healthcheck_samples.csv`, CC BY 4.0.

## Evidence boundaries (A / B / C)

- **A — directly measured:** all 150 health-check verdict lines were emitted by the watchdog on this EQi12. Safe to quote as "the monitor saw 150/150 green checks with zero restarts under the stated conditions."
- **B — component-level:** an HTTP 200 from a local endpoint plus a container health flag is a liveness signal, not an application correctness, data-integrity or performance benchmark.
- **C — not tested:** latency under load, WAN behaviour, failover, storage durability. No number here speaks to those.

## Known traps (read before reusing)

1. **"150/150 green" is a monitor verdict, not "zero incidents."** The same 24-hour window has a separate [event summary](../stability/EQi12_Event_Summary_24h.txt) reporting **4 system** warning/error/critical events (2 × DistributedCOM 10016, Kernel-Processor-Power 37, Service Control Manager 7024 for QuarkUpdaterService) and **28 application** events. A health check that polls an endpoint every five minutes will not observe events between polls or in other components. Quote both artifacts together or neither.
2. **The filename says 24h, the samples span ~12.6 h.** `TARGET_END` in the header is 2026-07-12T09:27:26, but the last recorded sample is 2026-07-11T22:01:34. The observed sample window is 754.5 minutes, not 24 hours, and the monitoring process did not log to its target end. Do not describe this as a completed 24-hour run.
3. **Blank `ERROR` is an empty field, not a confirmed "no error ever."** The watchdog writes `ERROR=` with nothing after it in every row; that is what the source contains. It records only what the check itself looked for.
4. **`HEALTHY=3` and `RUNNING=3` are counts, not identities.** The source line does not name which three containers. The companion resource dataset and the web-stack container baseline give the stack context; do not infer container names from this file alone.
5. **Two datasets share the same 150 timestamps.** This file and `EQi12_long_stability_samples.csv` describe the same run from different angles. Joining them on `sample_id`/timestamp is valid, but do not count them as independent replications.
6. **Event-summary capture time differs.** The event summary was captured at 05:01:58 on 2026-07-11, before the health-check run started at 09:27:26; its "last 24h" window is a different interval. The two are from the same day, not the same clock window — another reason to present them as complementary, not as a single synchronized timeline.
7. **Local time, not UTC.** Every timestamp carries the −07:00 offset as written by the source. Do not relabel it as UTC.

## Why this is published

Health-check logs almost always show green; that is exactly why they are poor evidence of a healthy system on their own. Publishing the all-green watchdog transcript **beside** the event summary that disagrees with it is more useful to a third party than publishing a clean "zero restarts, zero errors" headline — the honest artifact is the pair, with the mismatch explained.
