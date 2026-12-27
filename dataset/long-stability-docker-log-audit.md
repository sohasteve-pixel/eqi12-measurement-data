# EQi12 long-stability Docker soak: raw log audit

**Date collected:** 2026-07-11 → 2026-07-12 (UTC) · **Host:** Beelink EQi12, Intel Core i3-1215U (6C/8T), 16 GB DDR4-3200, WD PC SN540 512 GB NVMe, 2 × Realtek GbE.
**License:** CC BY 4.0 (see repository `LICENSE`).

## What this is

A line-anchored audit of the raw Docker-compose logs from the ~12.57-hour stability soak: **6,830 non-empty lines**, all 6,684 `GET / HTTP/1.1 200 896` access lines aggregated exactly by source and user agent, all four warning/suspicious-string lines copied verbatim with their physical source line numbers, and eleven startup/environment milestones copied verbatim. Every `raw_line` is transcribed from the source; aggregates are computed from the whole file and labelled as such, never mixed with verbatim rows.

This is a **log-layer** artifact, distinct from the already-published resource and watchdog views of the same run:

| Artifact | What it records |
|---|---|
| [`power/EQi12_Overnight_24h_Samples.csv`](../power/EQi12_Overnight_24h_Samples.csv) | Per-sample CPU, memory, disk and network counters (resource view) |
| [`EQi12_long_stability_samples.csv`](EQi12_long_stability_samples.csv) | The 150 resource samples with citation keys and field dictionary |
| [`EQi12_overnight_healthcheck_samples.csv`](EQi12_overnight_healthcheck_samples.csv) | The 150 watchdog verdict lines (HTTP 200 / 3 healthy / 0 restarts) |
| **This file** | The actual container log stream: startup, warnings, versions, kernel, and the exact HTTP probe distribution |

## Verbatim source

[`docker/EQi12_LongStability_Docker_Logs.txt`](../docker/EQi12_LongStability_Docker_Logs.txt), 6,830 non-empty lines across `web-1` (6,707), `database-1` (60) and `cache-1` (63). `source_line_no` is the physical 1-based line number in the source file, so any third party can jump straight to the line.

## Fields

| Column | Meaning |
|---|---|
| `record_id` | Sequential 1–26, added for reference. |
| `record_type` | `BOUNDARY` (computed totals/time span), `HTTP_AGGREGATE` (exact counts by probe group), `WARNING_AUDIT` (verbatim warning or suspicious-string line), `STARTUP_MILESTONE` (verbatim startup/environment line). |
| `container` | `web-1`, `database-1`, `cache-1` or `ALL` for cross-container aggregates. |
| `source_line_no` | Physical 1-based line number in the source; blank for computed rows without a single source line. |
| `field_name` | Short key for the row (e.g. `total_nonempty_lines`, `wget_probe_200_896`, `host_kernel`). |
| `value` | Exact count, verbatim token or `verbatim` when `raw_line` carries the full content. |
| `unit_or_status` | Unit, `verbatim`, or classification (`WARNING`, `NON_ERROR_METRIC`, `documented`). |
| `raw_line` | Verbatim source line for traceability; empty for computed totals. |
| `source_file` | Repository-relative source path. |
| `note` | Context explaining what the line does and does not prove. |

## Cite

> Beelink EQi12 long-stability Docker soak raw log audit (2026-07-11 → 2026-07-12), `sohasteve-pixel/eqi12-measurement-data`, dataset `EQi12_long_stability_docker_log_audit.csv`, CC BY 4.0.

## Evidence boundaries (A / B / C)

- **A — directly measured / observed:** the 6,830 log lines were emitted by the containers on this EQi12; all counts, timestamps, versions and warning strings come from that file.
- **B — liveness, not correctness:** 6,684 HTTP 200 responses of 896 bytes from a local nginx container prove that the endpoint answered, not that the application stack processed data correctly or that host resources were idle.
- **C — not tested:** WAN reachability, authenticated access, write-path durability, load latency, failover. No number here speaks to those.

## Known traps (read before reusing)

1. **This soak ran inside WSL2, not bare Windows.** Line 41 reports `OS: Linux 6.18.33.2-microsoft-standard-WSL2`. Do not present these container logs as a native Windows Docker host run.
2. **"Green" logs still contain three genuine configuration warnings.** PostgreSQL emitted `WARNING: no usable system locales were found` and `initdb: warning: enabling "trust" authentication for local connections`; Redis emitted `WARNING: Redis does not require authentication and is not protected by network restrictions`. A zero-restart soak is not a hardened configuration.
3. **`bf-error-rate` is not an error.** Line 496 is a RedisBloom module parameter (`{ bf-error-rate : 0.01 }`). A naive `grep -i error` over the log flags it; it is classified `NON_ERROR_METRIC` here.
4. **The initdb shutdown lines are not a crash.** Lines 49–71 are the standard postgres Docker entrypoint creating a temporary cluster, starting it, then shutting it down before the real data directory takes over. `logical replication launcher ... exited with exit code 1` belongs to that bootstrap phase.
5. **Probe counts are not traffic.** 6,525 of 6,684 requests are 10-second `Wget` probes from `127.0.0.1`; the remaining 159 are PowerShell probes from the Docker bridge gateway `172.18.0.1`. Both are health checks, not user load.
6. **The access window is ~12.57 h, not 24 h.** First access 11/Jul/2026 10:50:12 +0000, last 12/Jul/2026 05:05:10 +0000, crossing UTC midnight. The date rollover is why `12/Jul` lines sort before `11/Jul` in string order — parse timestamps before ordering.
7. **The 896-byte body is constant.** Every `GET /` returned the same 896-byte nginx default page. Never treat this as an application payload size or throughput measurement.
8. **Same run, different views — do not double count.** This file, `EQi12_long_stability_samples.csv` and `EQi12_overnight_healthcheck_samples.csv` describe the same overnight soak from three angles. Citing all three is fine; presenting them as three independent replications is not.

## Why this is published

A stability claim usually gets published as a clean pass rate — "150/150 green, zero restarts" — while the raw container logs are left unread. Publishing the exact warning lines, the WSL2 kernel line and the probe distribution beside the all-green watchdog transcript lets a third party judge both the uptime and the configuration quality of the same run.
