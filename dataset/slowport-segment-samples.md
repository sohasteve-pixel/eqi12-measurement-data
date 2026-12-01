# EQi12 — USB-A slow-port 3-round per-segment samples (verbatim)

**Dataset:** [`EQi12_slowport_segment_samples.csv`](EQi12_slowport_segment_samples.csv)
**License:** CC BY 4.0 (see repository `LICENSE`). Append-only: add rows, never rewrite existing ones.
**Source session:** 2026-07-13 04:24:30–04:35:24 local, one Beelink EQi12 (Intel Core i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe). Host machine name in log: `DESKTOP-ASAP43P`.
**Source files:** `storage/EQi12_USB_SlowPort_3Rounds_Raw.log` (48 per-segment lines + round summary), `storage/EQi12_USB_SlowPort_3Rounds.csv` (3-round summary), `storage/EQi12_USB_SlowPort_3Rounds_Raw.log` (PowerShell transcript header).
**Compiled:** 2026-12-02 by `scripts/tmp-build-slowport-samples-20261202.js` in this repository. Every numeric value is a verbatim transcription of one log line; column count (6) and quoting were verified on all 49 lines (48 data + 1 header).

## What this is

One external SSD (EAGET 1TB, drive `D:`) plugged into the **rear-left USB-A port** of the EQi12, in three consecutive rounds. Each round writes a deterministic 4 GiB file generated on the internal SSD, then reads the whole file back and compares its SHA256 to the source. The device under test is the **port path**, not the SSD in isolation: same SSD, same file, same procedure across all three rounds.

Each row is one **512 MiB progress checkpoint** from the raw PowerShell transcript — 8 checkpoints per write phase and 8 per read phase, 3 rounds = 48 rows. Values are copied exactly as logged (`39.48`, `43.12`, etc.); the only transformation is splitting the log line into columns. No averaging, smoothing or unit conversion is applied.

This is **A-level data for the host's USB path**: read directly from the machine under test. It is not a claim about USB generations, other ports, other SSDs or other machines.

## Field dictionary

| Column | Meaning |
|---|---|
| `round` | 1–3, in source order |
| `phase` | `write` or `read`; `write` = generating the file onto the external SSD, `read` = full readback for hash verification |
| `cumulative_mib` | MiB transferred so far in this phase, verbatim (512 / 1024 / … / 4096) |
| `total_mib` | Total size of the transfer, verbatim `4096` (4 GiB) |
| `mibps` | Speed reported at this checkpoint, verbatim `MiB/s` value from the log |
| `source_sha256` | Verbatim source-file SHA256 `25030DF25FBD998E590959F8A44832BDCE833E3C9E3746DAF5010435C3DACB12`, repeated per row so each sample is self-contained |

## Round summary, quoted from the source CSV

| Round | Bytes | WriteSeconds | WriteMiBps | ReadSeconds | ReadMiBps | HashMatch |
|---|---|---|---|---|---|---|
| 1 | 4294967296 | 104 | 39.38 | 95 | 43.12 | True |
| 2 | 4294967296 | 104.08 | 39.35 | 100.03 | 40.95 | True |
| 3 | 4294967296 | 103.04 | 39.75 | 99.8 | 41.04 | True |

Source SHA256 is identical on both sides of every round; the raw result file ends `TEST COMPLETE: 3/3 HASH MATCH`.

## Known traps (read before reusing)

1. **These are per-segment checkpoints, not independent runs.** The eight `write` rows in a round are progress samples of one 4 GiB transfer. Averaging 24 write rows does not give a new result; it approximates the same round-mean speed already in the summary CSV.
2. **The final checkpoint is the round's headline number.** `Round 1 WRITE DONE: 39.38 MiB/s` matches the 4096/4096 row `39.48` only approximately — the log's final line is its own computed summary, not always the last checkpoint verbatim. Both are in the source; use the summary CSV for round-level claims, this per-segment CSV for progress-shape questions.
3. **Readback is faster than write on this path but not identically so** (43.12 / 40.95 / 41.04 MiB/s). The 44.57 MiB/s spike at round 1's 2560 MiB checkpoint is a logged value, not a transcription error — it appears in the raw transcript and is retained verbatim.
4. **The source file was generated on the internal SSD**, so the measured path includes internal-NVMe read + external-port write. On a port this slow the internal side is far from saturated, but the number is a whole-workflow wall-time rate, not an isolated device benchmark.
5. **Do not convert MiB/s to USB generations.** The raw conclusion file calls this a "slow-port candidate" identified by repeated throughput; a ~39 MiB/s write wall-time does not prove a specific negotiated USB mode without a link-layer report.
6. **Hash equality proves integrity, not speed.** Three matching SHA256 values mean the copied bytes were identical, not that the port is fast or that the SSD is healthy in general.
7. **This is the same slow path as the USB-port dataset but a different experiment.** `EQi12_usb_port_throughput_runs.csv` compares four physical ports with different payloads; this dataset repeats one slow port three times with an identical 4 GiB payload. Do not merge or average across the two.
8. **The PowerShell transcript is local time** (`Start time: 20260713042430`, `End time: 20260713043524`). No timezone conversion is applied; any derived duration is a computed value.

## A / B / C boundary

- **A (direct measurement):** all per-segment speeds, round summaries, byte counts, durations and SHA256 values.
- **B (component-level):** the USB-A port path is a component of the host. These numbers must not be presented as an application result (backup tool, media server, container volume) without measuring that application separately.
- **C (not tested):** negotiated USB link speed, other ports, other SSDs/enclosures, sustained throughput beyond 4 GiB, and any cross-machine comparison. No number for these appears here.

## Citation

> Beelink EQi12 measurement archive (2026). *EQi12 — USB-A slow-port 3-round per-segment samples (verbatim)*. `dataset/EQi12_slowport_segment_samples.csv` and `dataset/slowport-segment-samples.md`, CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

Related pages: [USB port throughput runs](usb-port-runs.md), [network transfer runs](network-runs.md), [headline measurements](EQi12_headline_measurements.csv).
