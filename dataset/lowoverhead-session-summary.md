# EQi12 low-overhead background sample — session summary, field dictionary and citation

**File:** [`EQi12_lowoverhead_session_summary.csv`](EQi12_lowoverhead_session_summary.csv)
**Host:** one Beelink EQi12, Intel Core i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe, four Docker containers healthy.
**Collected:** 2026-07-13 (source records no timezone offset; times preserved verbatim).
**License:** CC BY 4.0. Append-only: add rows, never rewrite existing ones.

## What this is

A verbatim transcription of `power/EQi12_SSDIdle_05_LOW_OVERHEAD_FINAL.txt`: the **session-level
summary** of the low-overhead background sampling run — CPU/RAM average/min/max, the four
Docker containers' `stats` lines before and after the session, their health/uptime and published
ports, and the run's own boundary sentence.

This is a companion to, not a copy of,
[`EQi12_idle_background_samples.csv`](EQi12_idle_background_samples.md). That dataset holds the
60 per-sample CPU/RAM rows; **this one holds the container layer and the summary those samples
roll up into**. The two are the same 2026-07-13 session viewed at different granularity. Do not
average them together or treat them as independent runs.

| `record_type` | Rows | Meaning |
|---|---:|---|
| `SESSION` | 10 | Header + CPU/RAM avg/min/max triplets, verbatim |
| `DOCKER_BEFORE` | 4 | Four `docker stats` lines before the sample window |
| `DOCKER_AFTER` | 4 | Four `docker stats` lines after the sample window |
| `CONTAINER_HEALTH` | 4 | Health/uptime + published ports at session end |
| `BOUNDARY` | 1 | The run's own "not a clean-boot idle" caveat |

## Fields

| Field | Meaning |
|---|---|
| `record_type` | Partition key: `SESSION` / `DOCKER_BEFORE` / `DOCKER_AFTER` / `CONTAINER_HEALTH` / `BOUNDARY`. Never cross-average. |
| `source_file` | Original `.txt` under `power/`, verbatim basename. |
| `source_row` | 1-based line number in that source file (BOM line counted as line 1). |
| `subject` | The entity the row describes: `run`, a metric name, or a container name. |
| `metric` | Field label as recorded (e.g. `avg`, `name|cpu%|mem/limit`, `status|ports`). |
| `value_raw` | Verbatim value or verbatim pipe-delimited line. Percent signs, units and `MiB`/`GiB` all preserved. |
| `note` | Boundary or interpretation note added at transcription time, clearly not source data. |

All fields are double-quoted. Every row has exactly seven columns; a `%` or `MiB / GiB` in
`value_raw` is part of the recorded string, not a computed number.

## Cite

> sohasteve-pixel (2026). *EQi12 low-overhead background sample — session summary* (v1.0).
> `dataset/EQi12_lowoverhead_session_summary.csv`, eqi12-measurement-data. CC BY 4.0.

## Evidence boundary

- **A (measured):** CPU/RAM counters and per-container stats on this EQi12 during the sampled window.
- **B (component-level):** none derived here — no application throughput is inferred from these counters.
- **C (not tested):** no clean-boot idle measurement, no file-sync/monitoring application benchmark,
  and no wall-power wattage. The source contains no watt readings; do not read "low overhead" as "low power."

## Known traps

1. **"Low overhead" describes the observation method, not a low-power result.** It means one
   performance-counter request replaced per-sample Docker polling; the source has no watts.
2. **Not a clean-boot idle.** Windows, Codex and other resident desktop applications remained open.
   The source's own boundary sentence says so, and it is transcribed verbatim in `BOUNDARY`.
3. **The `7.638GiB` limit is the WSL2 VM boundary**, not the host's 16 GB. Containers saw that
   ceiling; this is the same boundary the WSL2 baseline snapshot documents.
4. **Before/after are two snapshots, not a delta benchmark.** The CPU percentages are single
   instants from `docker stats`; do not subtract them and call the difference a trend.
5. **Jellyfin's uptime (11 hours) differs from the other three containers (35 minutes)** at session
   end — a fact of the capture, not a restart event in this window.
6. **Port `127.0.0.1:18096->8096/tcp` is loopback-only.** It is not LAN-reachable; WSL2 NAT and
   localhost forwarding are a separate layer documented in the WSL2 baseline page.
7. **No timezone offset in the source timestamps.** The `-07:00` offset appears in other files
   from the same test batch but is absent here; do not assume it.
8. **This run and the docker-polling run are the same session at different granularity**, not two
   independent samples. The polling run's CPU includes the observer's own cost; this run's summary
   is the one the site quotes for the headline numbers.
