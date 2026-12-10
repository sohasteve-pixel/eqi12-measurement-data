# EQi12 NVMe SMART Baseline Snapshot — citable dataset

A field-by-field transcription of a single read-only `smartctl` query on the Beelink EQi12's
stock internal SSD, captured 2026-07-11 22:40:49 PDT. Every value is copied verbatim from
`storage/EQi12_InternalSSD_SMART_2026-07-11.txt`; nothing is averaged, rounded or inferred.

- **File:** `dataset/EQi12_nvme_smart_baseline.csv` (UTF-8 with BOM, comma-separated, all fields quoted)
- **Version:** 1.0 — 2026-12-10
- **Rows:** 28 attributes, 4 columns
- **License:** [CC BY 4.0](../LICENSE) — use, chart, reanalyse, with attribution
- **Canonical URL:** https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_nvme_smart_baseline.csv

## Why this file exists

Two SMART counters are easy to miss in a health check, yet they are the ones that describe
temperature history rather than the instantaneous reading. This capture shows `Temperature: 38 C`
right now, but also `Warning Composite Temperature Time: 0` and
`Critical Composite Temperature Time: 0` — the cumulative minutes spent above each threshold.
Publishing a single "38 C, PASSED" line hides the fact that the drive is reporting *no*
historical threshold excursions at all. This CSV keeps the instantaneous and the cumulative
fields side by side so a third party can audit the whole picture.

The deliberately retained oddities matter too: `Unsafe Shutdowns: 2` is left as 2, and the serial
number is left blank because the source note says it was not written into the public archive.
A dataset that scrubs the awkward fields is less useful than one that shows them.

## How to cite

> Steve (HomeLab Toolkit), *Beelink EQi12 NVMe SMART Baseline Snapshot*, v1.0, 2026.
> Dataset: `eqi12-measurement-data/dataset/EQi12_nvme_smart_baseline.csv`.
> CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

```bibtex
@misc{eqi12_nvme_smart_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 NVMe SMART Baseline Snapshot (v1.0)},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_nvme_smart_baseline.csv}},
  note         = {CC BY 4.0. Single read-only smartctl 7.5 query on WD PC SN540 512GB; instantaneous and cumulative SMART fields transcribed verbatim.}
}
```

## Field dictionary

| Column | Meaning |
|---|---|
| `attribute` | SMART field name as printed by `smartctl`, except three context rows (`collection_time_local`, `tool`, `device_model`, `device_capacity_bytes`, `nvme_version`) that preserve capture metadata. |
| `value` | Verbatim value as printed. Hex values (`0x00`) stay hex; counts stay integers; status strings stay as-is. |
| `unit` | Unit printed or implied by smartctl. Empty for status strings and metadata rows. |
| `note` | Provenance or caveat. Not a derived result. |

## Evidence-class boundary (A / B / C)

- **A — directly observed:** every numeric field here was read from `smartctl` on the EQi12's
  own WD PC SN540 drive. It is safe to say "we read this value on our unit".
- **B — component-level:** the `[738 GB]` / `[733 GB]` decimal totals in the source bracket are
  smartctl's own unit conversion of `Data Units Read/Written`. Do not present them as an
  application's write volume, and do not compare them to a different tool's counter without
  matching the unit definition (NVMe data units are 512,000 bytes, not 512).
- **C — not measured:** this is a single point-in-time read. It says nothing about drive
  endurance over time, sustained write speed, or failure probability. Do not extrapolate a
  lifespan from `Percentage Used: 0`.

## Known traps

1. **`PASSED` is the drive's own self-assessment**, not an independent health guarantee and not
   a speed benchmark. A drive can report `PASSED` and still fail; the field means only that the
   vendor's SMART thresholds were not tripped at capture.
2. **Instantaneous vs cumulative temperature are different fields.** `Temperature`, `Temperature
   Sensor 1` and `Sensor 2` are "right now"; `Warning/Critical Composite Temperature Time` are
   cumulative minutes above a threshold. A cool reading today does not imply zero historical
   excursions — here both counters happen to be 0, but that is a fact to read, not assume.
3. **`Critical Warning: 0x00` is a bitmask, not a percentage.** Each bit is a separate warning
   (spare, temperature, media reliability, backup failed, etc.). `0x00` means no bits set at
   capture; a future non-zero value must be decoded bit by bit, not treated as a severity score.
4. **`Unsafe Shutdowns: 2` is retained.** Do not round it to zero or omit it for a cleaner story;
   it is a genuine counter on this unit and part of what makes the snapshot auditable.
5. **Serial number is deliberately blank.** The source note says it was not written into the
   public archive. Do not fill it in from memory or from another log.
6. **No self-test was run.** `Self-test status: No self-test in progress; No Self-tests Logged`
   means this is a passive read, not a stress or endurance result. "No errors logged" refers to
   the Error Information Log, not to a guarantee that no error will ever occur.
7. **Timestamp is local PDT (`-07:00`), not UTC.** Do not merge it with UTC-stamped event logs
   without converting the offset first.
8. **This is one drive in one machine.** It describes the stock WD PC SN540 in the EQi12; it is
   not a statement about NVMe SSDs in general, other capacities, or other firmware.

## Source

- Raw text: `storage/EQi12_InternalSSD_SMART_2026-07-11.txt` (smartmontools smartctl 7.5).
- Related reading: homelabtoolkit.com `/fix/nvme-smart-critical-warning-temperature/` — which
  explains the five critical-warning bits and the two cumulative temperature counters that this
  dataset records.
