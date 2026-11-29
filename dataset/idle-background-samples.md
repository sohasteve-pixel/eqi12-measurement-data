# EQi12 background-state resource samples — field dictionary and citation

**File:** [`EQi12_idle_background_samples.csv`](EQi12_idle_background_samples.csv)
**Host:** one Beelink EQi12, Intel Core i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe, four Docker containers healthy.
**Collected:** 2026-07-13 (timestamps are preserved verbatim with their original `-07:00` offset).
**License:** CC BY 4.0. Append-only: add rows, never rewrite existing ones.

## What this is

Two five-minute background-state sampling runs, 60 rows each, transcribed verbatim from
`power/EQi12_SSDIdle_02_IDLE_SAMPLES_5MIN.csv` and
`power/EQi12_SSDIdle_04_LOW_OVERHEAD_IDLE_5MIN.csv`. The runs are partitioned by `run_id` and
**must not be averaged together**: they used different observation methods.

| run_id | Samples | Method | Memory columns present |
|---|---:|---|---|
| `docker_polling_5s` | 60 | Per-sample Docker stats polling, roughly every 9 s | `used_memory_mb`, `free_memory_mb`, `docker_stats` |
| `low_overhead_5s` | 60 | One performance-counter request, 60 samples at 5 s | `available_memory_mb` only |

The second run's own summary (`power/EQi12_SSDIdle_06_COMPACT_SUMMARY.txt`) reports CPU
average/minimum/maximum 16.87 / 13.39 / 23.05 percent and available RAM average/minimum/maximum
5869 / 5756 / 5946 MB for that run. The first run is retained because its per-container rows are
original evidence — **and because the observer itself added measurable CPU overhead**. The
summary explicitly declines to use the first run for the headline for that reason.

## Fields

| Field | Meaning |
|---|---|
| `run_id` | Partition key: `docker_polling_5s` or `low_overhead_5s`. Never cross-average. |
| `sample_no` | 1–60 within a run, in original order. |
| `timestamp` | Original timestamp string, including fractional seconds and `-07:00` offset. |
| `cpu_percent` | CPU percent as recorded by that run's collector. |
| `used_memory_mb` | Run 1 only: Windows reported used memory in MB. Blank in run 2. |
| `free_memory_mb` | Run 1 only: Windows reported free memory in MB. Blank in run 2. |
| `available_memory_mb` | Run 2 only: Windows reported available memory in MB. Blank in run 1. |
| `docker_stats` | Run 1 only: verbatim per-container `name|cpu%|memory / limit` entries. |
| `source_file` | Original raw CSV under `power/`. |

All fields are double-quoted. Every row has exactly nine columns; blank cells mean "not collected
by this run," not zero.

## Cite

> sohasteve-pixel (2026). *EQi12 background-state resource samples* (v1.0).
> `dataset/EQi12_idle_background_samples.csv`, eqi12-measurement-data. CC BY 4.0.

## Evidence boundary

- **A (measured):** CPU, memory and per-container rows on this EQi12.
- **B (component-level):** none — no application throughput is derived here.
- **C (not tested):** no file-sync application was installed, configured or benchmarked during either run. Do not read these samples as Syncthing, Seafile or Nextcloud resource usage.

## Known traps

1. The two runs are **not** a before/after benchmark of the observer; different cadence and different memory metrics.
2. The first run's CPU samples include the cost of polling Docker itself.
3. Windows and other resident desktop applications stayed open: this is an unattended background state, **not** a clean-boot OS idle measurement.
4. `used_memory_mb` and `available_memory_mb` are different Windows concepts; never treat them as interchangeable.
5. Timestamps carry an original `-07:00` offset; converting them to local time without noting the offset creates a false chronology.
6. "Four containers healthy" is a health check at the end of the window, not proof of zero restarts throughout.
7. The file records resource state only. It cannot support a claim about SSD idle wear, disk throughput or power draw.
8. Sample 1 of run 1 (26.76% CPU) is not an outlier to delete; it is the first observation after the collector started.
