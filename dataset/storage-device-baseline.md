# EQi12 storage device baseline — field dictionary and citation

**File:** [`EQi12_storage_device_baseline.csv`](EQi12_storage_device_baseline.csv)
**Host:** one Beelink EQi12, Intel Core i3-1215U, 16 GB DDR4-3200. Internal WD PC SN540 512 GB NVMe + one EAGET 1 TB USB SSD attached during capture.
**Collected:** 2026-07-11 (pre-test, `-07:00` offset) and 2026-07-13 09:41:48 (idle summary, no offset recorded). Values preserved verbatim.
**License:** CC BY 4.0. Append-only: add rows, never rewrite existing ones.

## What this is

A verbatim transcription of four previously-unreferenced lab logs that together describe **what storage devices the EQi12 actually reported, and how the idle-resource run was framed**:

| `record_type` | Rows | Source file | Meaning |
|---|---:|---|---|
| `PRETEST` | 15 | `storage/EQi12_InternalSSD_PreTest.txt` | `Get-PhysicalDisk` + `Get-Volume` fields for the internal SN540 and C: volume, verbatim |
| `GET_DISK` | 3 | `power/EQi12_SSDIdle_00_DISKS.txt` | `Get-Disk`-style table: header + two disk rows |
| `GET_PHYSICAL` | 3 | `power/EQi12_SSDIdle_00_PHYSICAL_DISKS.txt` | `Get-PhysicalDisk`-style table: header + two disk rows |
| `IDLE_SUMMARY` | 5 | `power/EQi12_SSDIdle_03_FINAL_SUMMARY.txt` | Run header, WinSAT status, and the 60×5s CPU/RAM avg/min/max |
| `CONTAINER` | 4 | same idle summary | Four container health/uptime/published-port lines after the sample |

This is a **device-identity and run-context layer**, not a performance benchmark. It is the provenance behind the site's "512 GB SN540" and "one slow USB port" statements — useful for anyone checking whether the marketing capacity, the PowerShell-reported size and the partition size agree.

## Fields

| Field | Meaning |
|---|---|
| `record_type` | Partition key: `PRETEST` / `GET_DISK` / `GET_PHYSICAL` / `IDLE_SUMMARY` / `CONTAINER`. Never cross-average. |
| `source_file` | Original `.txt` basename under `storage/` or `power/`, verbatim. |
| `source_row` | 1-based line number in that source file (BOM line counted as line 1). |
| `subject` | Entity the row describes: `header`, `physical_disk`, `volume_C`, `disk`, a container name, or a metric label. |
| `metric` | Field label as recorded (e.g. `FriendlyName`, `Size`, `CPU avg/min/max`, `status\|ports`). |
| `value_raw` | Verbatim value or verbatim table row. Units, separators and `\|` all preserved. |
| `note` | Boundary or interpretation note added at transcription time, clearly not source data. |

All fields are double-quoted. Every data row has exactly seven columns; a comma or `|` inside `value_raw` is part of the recorded string.

## Cite

> sohasteve-pixel (2026). *EQi12 storage device baseline* (v1.0).
> `dataset/EQi12_storage_device_baseline.csv`, eqi12-measurement-data. CC BY 4.0.

## Evidence boundary

- **A (measured):** the device identities, bus types, reported sizes, health statuses, partition data, and the 60×5s CPU/RAM counters on this one EQi12, transcribed from the logs.
- **B (component-level):** none derived here — no USB/NVMe throughput is inferred from these identity fields. Throughput lives in `usb-port-runs.md` and `slowport-segment-samples.md`.
- **C (not tested):** no WinSAT storage score (the source explicitly says `NOT_RUN_NONADMIN`), no S.M.A.R.T. endurance test, no wall-power wattage in these four files. Do not read the CPU/RAM idle sample as a disk benchmark.

## Known traps

1. **512 GB marketing vs 476.94 GiB reported.** `Size = 512110190592` bytes is decimal 512 GB but binary 476.94 GiB — the two tables' `SizeGB` field already shows the binary figure. Do not treat the gap as missing capacity.
2. **Two different `Size` values for the same drive.** The physical disk reports `512110190592` bytes; the C: volume reports `510808887296` bytes. The ~1.3 GB difference is partition/firmware reservation, not disk wear or a second device.
3. **`Get-Disk` and `Get-PhysicalDisk` number rows differently.** `GET_DISK` shows `Number 1` for the USB SSD and `Number 0` for the SN540; `GET_PHYSICAL` has no `Number` column at all. Do not join the two tables on row position.
4. **`OperationalStatus` differs by tool.** `PRETEST` and `GET_PHYSICAL` say `OK`; `GET_DISK` says `Online`. Both are healthy states on different cmdlets, not a contradiction or a state change.
5. **WinSAT did not run.** `NOT_RUN_NONADMIN; elapsed seconds: 0.01` means the storage assessment was skipped for lack of admin rights. There is no `WINSAT KEY RESULTS` value in the source despite the header — no number is invented here.
6. **The `CONTAINER` ports are mixed scope.** Jellyfin is `127.0.0.1:18096->8096/tcp` (loopback only), the web container is `0.0.0.0:18080->80/tcp` (all interfaces), and the database/cache show only container ports (`5432/tcp`, `6379/tcp`). Do not read all four as LAN-reachable.
7. **Jellyfin uptime 11 hours vs the other three 28 minutes** at capture — a fact of the sample window, not a restart in this run.
8. **Two capture dates, two offsets.** The pre-test carries `-07:00`; the idle summary's `Started:` line has no offset. They are different sessions 2 days apart, not one continuous capture.
