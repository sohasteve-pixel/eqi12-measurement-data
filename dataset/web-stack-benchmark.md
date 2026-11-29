# EQi12 Docker web-stack benchmark runs

**Date collected:** 2026-07-13 · **Host:** Beelink EQi12, Intel Core i3-1215U (6C/8T), 16 GB DDR4-3200, WD PC SN540 512 GB NVMe, 2 × Realtek GbE.
**Containers:** `nginx:alpine`, `postgres:17-alpine`, `redis:8-alpine`, loopback only, Docker on Windows.
**License:** CC BY 4.0 (see repository `LICENSE`).

## What this is

Thirteen benchmark rows from one session: isolated HTTP, PostgreSQL and Redis runs, a three-way mixed run, and two explicitly invalid early HTTP rows. Each row keeps the raw value from the source log; `included`/`excluded` records whether it feeds any published conclusion.

## Fields

| Column | Meaning |
|---|---|
| `run_id` | Stable identifier: `NGX`=nginx, `PGB`=pgbench, `RDS`=redis-benchmark, `MIX`=mixed; `ISO`/`mixed` group. |
| `test_group` | `isolated` (one workload) or `mixed` (three workloads concurrent) or `invalid` (excluded harness). |
| `workload` | Tool and scenario as described in the source. |
| `concurrency`, `clients`, `threads` | Harness settings; blank where that harness did not expose the parameter. Do not infer one from another. |
| `duration_sec` | Stated run length; blank where the source did not state it. |
| `success_ops`, `errors`, `failed_transactions` | Raw counters; pgbench reports `failed_transactions`, HTTP reports `errors` + `success_ops`. |
| `rps`, `tps` | Requests/s (nginx, Redis) or transactions/s (pgbench). Different units — never sum them. |
| `latency_avg_ms`, `latency_p50_ms`, `latency_p95_ms` | Reported latency; which statistic exists depends on the harness. |
| `rps_min`, `rps_max` | Sample-range minimum/maximum of mixed nginx RPS, not percentiles. |
| `host_cpu_avg_pct` | Sampled host CPU average during a run. In mixed rows it is shared across workloads — do not attribute it to nginx alone. |
| `source_file`, `included`, `notes` | Traceability and exclusion reason. |

## Cite

> Beelink EQi12 Docker web-stack benchmark runs (2026-07-13), `sohasteve-pixel/eqi12-measurement-data`, dataset `EQi12_web_stack_benchmark_runs.csv`, CC BY 4.0.

## Evidence boundaries (A / B / C)

- **A — directly measured:** all values in this CSV were taken on this EQi12. Safe to quote as this machine's results under the stated conditions.
- **B — component-level:** these are nginx static-page, pgbench and redis-benchmark numbers. They are **not** a dynamic web application's throughput and must not be presented as one. The mixed run is three synthetic loads at once, not a real site.
- **C — not tested:** TLS termination, WAN latency, real application queries, disk-backed database at scale, multi-host concurrency. No number here speaks to those.

## Known traps (read before reusing)

1. **The first HTTP harness produced invalid 50/100-concurrency results.** Its synchronous test client hit thread-pool starvation on the test machine, so low early RPS figures are a client artefact, not a server result. Only the corrected async results (`*_FIXED_RESULT.txt`, `included=included`) are usable. The two invalid rows are kept so you can see the exclusion, not to be averaged in.
2. **`rps` and `tps` are different units.** nginx/Redis requests per second and pgbench transactions per second cannot be added or plotted on one axis as a single "throughput."
3. **Redis p50 is a latency percentile from `redis-benchmark`,** with its default pipeline behaviour; it is not the same measurement as nginx P95 or pgbench average latency.
4. **`host_cpu_avg_pct` in mixed rows is one shared host number** (63.42%), not a per-container cost. Three rows carry it; it is the same sample.
5. **pgbench used a temporary `scale=10` database and `tps` is "without initial connection time."** Connection setup cost is excluded by the tool's own reporting; do not read the figure as end-to-end request latency.
6. **`rps_min`/`rps_max` (6240.67–10420.37) are a range of samples** across the mixed nginx run, not a confidence interval or percentile.
7. **Loopback, static page, synthetic data.** The source concludes these results cannot be read as public dynamic-site concurrency; application code, TLS, disk, network and query complexity are all absent from this test.
8. **Cleanup is part of the evidence:** the temporary pgbench database was dropped and Redis DB 15 had `DBSIZE=0` afterwards; all three containers stayed `healthy` with no restart.
