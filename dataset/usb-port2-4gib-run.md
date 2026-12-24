# EQi12 Rear-Left-2 USB Port, 4 GiB Run — citable provenance dataset

A single verbatim row from `storage/EQi12_USB_SSD_Port2_4GiB_Result.txt`, captured on
2026-07-11 at 07:44:11 -07:00 on a Beelink EQi12. It fills a specific gap left by the
published 50 GiB four-port comparison: **the same rear-left-2 connector was also exercised
with a 4 GiB payload, a full SHA256 on both sides, and a readback**, producing a write rate
of 295.03 MiB/s and a readback rate of 1431.96 MiB/s.

That readback number is the reason to publish this row honestly rather than fold it into a
chart. A 4 GiB readback completing in 2.86 s is consistent with a cached path; it is **not**
an external-SSD sustained throughput result. The published value is transcribed verbatim so
third parties can see why payload size changes the measured rate.

- **File:** `dataset/EQi12_usb_port2_4gib_run.csv` (UTF-8, comma-separated, all fields quoted)
- **Version:** 1.0 — 2026-12-24
- **Rows:** 1 run, 22 columns, `test_group = usb_port2_4gib`
- **Test bed:** Beelink EQi12, Windows 11, EAGET SSD 1TB on `D: EQi12_TEST NTFS`, rear panel second port from the left (后面左二), July 2026
- **License:** [CC BY 4.0](../LICENSE) — use, chart, reanalyse, with attribution
- **Canonical URL:** https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_usb_port2_4gib_run.csv

## How to cite

> Steve (HomeLab Toolkit), *Beelink EQi12 Rear-Left-2 USB Port, 4 GiB Run*, v1.0, 2026.
> Dataset: `eqi12-measurement-data/dataset/EQi12_usb_port2_4gib_run.csv`.
> CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

BibTeX:

```bibtex
@misc{eqi12_usb_port2_4gib_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 Rear-Left-2 USB Port, 4 GiB Run (v1.0)},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_usb_port2_4gib_run.csv}},
  note         = {CC BY 4.0}
}
```

## Field dictionary

| Field | Meaning |
|---|---|
| `run_id` | `PORT2-4GIB-R1`; single row in this group |
| `test_group` | `usb_port2_4gib`; partition key, never average across groups |
| `capture_timestamp` | Verbatim local capture timestamp with `-07:00` offset |
| `device` | External SSD identity as written in the raw file (`EAGET SSD 1TB`) |
| `volume` | Windows volume label and filesystem (`D: EQi12_TEST NTFS`) |
| `physical_connector` | `rear panel, second port from the left` |
| `connector_label_zh` | Verbatim Chinese connector label (`后面左二`) |
| `payload_bytes` | `4294967296` bytes (4 GiB, binary) |
| `payload_label` | Verbatim payload label (`4 GiB`) |
| `write_seconds` | `13.88` s wall-clock write |
| `write_mibps` | `295.03` MiB/s derived rate, verbatim from the raw result file |
| `dhash_seconds` | `4.07` s to hash the source on D: |
| `readback_seconds` | `2.86` s readback, verbatim |
| `readback_mibps` | `1431.96` MiB/s derived rate, verbatim — see trap 1 |
| `chash_seconds` | `5.4` s to hash the readback copy on C: |
| `sha256_d` | Full SHA256 of the source file on D: |
| `sha256_c` | Full SHA256 of the readback copy on C: |
| `hash_match` | `True` — byte-for-byte integrity match |
| `disk_health` / `volume_health` | `Healthy` / `Healthy`, verbatim |
| `method_note` | Scope boundary and explicit warning against cross-group averaging |
| `source_file` | `storage/EQi12_USB_SSD_Port2_4GiB_Result.txt` |

## A / B / C boundary

- **A (direct measurement):** all timing, derived MiB/s rates, SHA256 hashes and health
  strings on the tested Beelink EQi12 with the stated EAGET SSD 1TB and connector.
- **B (component-level, not extrapolated):** the ~301 MiB/s write on the same connector in
  the 50 GiB four-port run (`EQi12_usb_port_throughput_runs.csv`, `PORT50-R2`) shows the two
  write payloads agree closely; this row does **not** establish the behaviour of any other
  port, cable, enclosure or SSD.
- **C (not measured):** negotiated USB link generation, sustained external-SSD read speed
  without caching, and power draw during this run. Do not infer a USB generation from
  `1431.96` or `295.03` MiB/s.

## Eight traps before you reuse this row

1. **1431.96 MiB/s is not sustained readback.** 4 GiB in 2.86 s is a small-payload cached
   path. The 50 GiB readback on the same physical connector (`PORT50-R2`) is `431.8` MiB/s.
   Neither number is a clean uncached media read.
2. **Different payload, different hash.** This row uses SHA256 `41140A09...` and 4 GiB;
   `PORT50-R2` uses `10B919C7...` and 50 GiB. They are distinct test files — do not join
   them as two samples of one run.
3. **Write rates agree, but only within the same attached path.** `295.03` MiB/s here vs
   `301.91` MiB/s on the 50 GiB run describes port + cable + enclosure + SSD, not the
   connector in isolation.
4. **The slow-port finding comes from the 50 GiB group, not this row.** Rear-left-2 is one
   of the three fast ports in the four-port comparison; the ~36 MiB/s outlier is rear-left-1.
5. **Two hash passes are part of the elapsed story, not the write rate.** `dhash_seconds`
   (4.07 s) and `chash_seconds` (5.4 s) are separate operations; `write_seconds` (13.88 s)
   is the write itself.
6. **Timestamps carry `-07:00`, not UTC.** Keep the original offset when comparing with logs
   recorded in other time zones.
7. **`Healthy` is a Windows health string, not a SMART verdict.** This file contains no
   SMART attributes or wear counters.
8. **Single row = provenance, not a distribution.** Cite it as one documented run with full
   integrity evidence, not as a statistical throughput estimate.

## Related datasets

- [`EQi12_usb_port_throughput_runs.csv`](EQi12_usb_port_throughput_runs.csv) and
  [`usb-port-runs.md`](usb-port-runs.md) — the 50 GiB four-port comparison (8 runs).
- [`EQi12_slowport_segment_samples.csv`](EQi12_slowport_segment_samples.csv) — 512 MiB
  segment samples from three 4 GiB rounds on the slow rear-left-1 port.
- [`EQi12_storage_device_baseline.csv`](EQi12_storage_device_baseline.csv) — device identity
  and run context for the internal SN540 and attached disks.
