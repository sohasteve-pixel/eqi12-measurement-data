# EQi12 S3 Wake-on-LAN Windows Event Log — verbatim citable dataset

Event-by-event transcript of `network/EQi12_S3_WOL_Windows_Events.txt`, the Windows Event
Viewer export recorded during the five-cycle sleep (S3) Wake-on-LAN test on the Beelink
EQi12 on 2026-07-12. Every field is copied verbatim from the source export; no timestamps
are converted, no deltas are averaged and no wake source is reclassified.

- **File:** `dataset/EQi12_s3_wol_windows_event_log.csv` (UTF-8, comma-separated, all fields quoted)
- **Version:** 1.0 — 2027-01-02
- **Rows:** 21 events, 18 columns (5 × Kernel-Power 42, 5 × Kernel-Power 107, 6 × Kernel-General 1, 5 × Power-Troubleshooter 1)
- **License:** [CC BY 4.0](../LICENSE) — use, chart, reanalyse, with attribution
- **Canonical URL:** https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_s3_wol_windows_event_log.csv

## Why this file exists

`EQi12_wol_power_state_cycles.csv` publishes the **per-cycle** S5/S3 result (5/5 shutdown,
4/5 sleep) by joining the script log to the Windows wake-source events. It does not publish
the **event-log layer itself** — all 21 raw event blocks, their three providers, every
hardware-clock `Time Delta`, `Sleep Reason`, `Current time zone bias` and `source_line`
physical line numbers. This CSV fills that provenance gap so a third party can recompute
the 4/5 attribution and inspect the six time-sync deltas directly instead of trusting the
cycle-level table.

The point of the raw layer is the mismatched counts: the S3 script log says `RECOVERY` for
all five cycles, but the fifth Power-Troubleshooter event says `Wake Source: Power Button`
after a `282430 ms` hardware-clock correction — the tell that a human pressed the button.

## How to cite

> Steve (HomeLab Toolkit), *Beelink EQi12 S3 Wake-on-LAN Windows Event Log*, v1.0, 2027.
> Dataset: `eqi12-measurement-data/dataset/EQi12_s3_wol_windows_event_log.csv`.
> CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

```bibtex
@misc{eqi12_s3_wol_event_log_2027,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 S3 Wake-on-LAN Windows Event Log (v1.0)},
  year         = {2027},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_s3_wol_windows_event_log.csv}},
  note         = {CC BY 4.0. 21 verbatim Windows event blocks from the 2026-07-12 five-cycle S3 WOL test; four NIC wake sources and one Power Button wake source.}
}
```

## Field dictionary

| Column | Meaning |
|---|---|
| `event_no` | Sequential event block index 1–21 in file order. |
| `time_created_local` | Verbatim `TimeCreated` value as displayed by Windows Event Viewer (`7/12/2026 6:08:08 AM` etc.). |
| `event_id` | Verbatim `Id`: `42` (entering sleep), `107` (resumed from sleep), `1` (Kernel-General time change or Power-Troubleshooter resume). |
| `provider_name` | Verbatim `ProviderName`: `Microsoft-Windows-Kernel-Power`, `Microsoft-Windows-Kernel-General`, `Microsoft-Windows-Power-Troubleshooter`. |
| `sleep_reason` | Verbatim `Sleep Reason` from Kernel-Power event 42 (`Application API` in all five sleep events). Empty for other providers. |
| `time_delta_ms` | Numeric part of `Time Delta: N ms` from Kernel-General event 1 (4389, 56525, 25444, 20449, 20356, 282430). Empty for other providers. |
| `time_delta_raw` | Full verbatim `Time Delta` line value including ` ms`, for traceability. |
| `rtc_time_field` | Verbatim `RTC time:` value including its leading/trailing invisible U+200E left-to-right marks as exported by Windows. |
| `timezone_bias_min` | Verbatim `Current time zone bias` (`420` = UTC−7:00 in the lab session, **not** UTC+8). |
| `rtc_time_is_in_utc` | Verbatim `RTC time is in UTC` (`false` in all six rows). |
| `system_time_based_on_rtc` | Verbatim `System time was based on RTC time` (`false` in all six rows). |
| `change_reason` | Verbatim `Change Reason` from Kernel-General event 1. |
| `process_field` | Verbatim `Process` field (`'' (PID 4)`). Kept verbatim with its two single quotes. |
| `sleep_time_utc` | Verbatim `Sleep Time:` from Power-Troubleshooter event 1, labelled `Z` in the source. |
| `wake_time_utc` | Verbatim `Wake Time:` from Power-Troubleshooter event 1, labelled `Z` in the source. |
| `wake_source` | Verbatim `Wake Source:` from Power-Troubleshooter event 1. Four rows say `Device -Realtek PCIe GbE Family Controller`; the fifth says `Power Button`. |
| `source_line` | Physical line range in `network/EQi12_S3_WOL_Windows_Events.txt` (`L<n>-L<m>`), 1-based, so any cell can be located in the original export. |
| `notes` | Plain-language reading of that event, clearly separated from verbatim columns. |

Empty cells mean the field does not belong to that provider's event — not a missing measurement.

## Evidence boundary (A / B / C)

| Class | Meaning | May appear here? |
|---|---|---|
| **A** | Directly recorded on the tested Beelink EQi12, with raw file | Yes — every event field is verbatim from the Windows export |
| **B** | Component benchmark used for capacity reasoning, not an end-to-end result | No |
| **C** | Not measured | No — no value stated for unmeasured things |

Scope limits for reuse:

- All values describe **one tested configuration** (Beelink EQi12, Intel Core i3-1215U,
  16 GB DDR4-3200, WD PC SN540 512 GB NVMe, 2× Realtek GbE, Intel AX200, Windows 11).
  They are not claims about other mini PCs, NICs, chipsets or Windows builds.
- `wake_source` is an **OS-reported attribution**, not a packet capture and not a reliability
  estimate. Four out of five is a count over five cycles; do not present it as "80% reliability".
- No through-wall, WAN, IPv6 or Wi-Fi wake behaviour appears in this export.
- The event export itself has no S5 (full shutdown) rows; for S5 attribution see
  `EQi12_wol_power_state_cycles.csv` and its companion notes.

## Known traps in the raw artifact

1. **Six `Time Delta` rows for five sleep cycles.** Kernel-General event 1 fires `4389 ms`
   after the first sleep entry (6:08:12 AM) as well as once after each of the five wake
   events. Do not zip the six deltas one-to-one with the five cycles — the first delta is a
   clock-sync event, not a wake.
2. **`Time Delta` is not wake latency.** It is the hardware-clock correction applied by
   Windows after resume, measured against the system clock. The comparable sleep-to-wake
   numbers are `Sleep Time` / `Wake Time` in Power-Troubleshooter event 1.
3. **Cycle 5's `282430 ms` delta is the outlier, not noise.** It matches the only
   `Wake Source: Power Button` row; the other four wake deltas are 56525, 25444, 20449 and
   20356 ms. Keep it — removing it fabricates a 5/5 WOL result.
4. **Two different clock labels in one file.** `TimeCreated` is displayed in UTC−7:00 local
   time (`Current time zone bias: 420`), while `Sleep Time` and `Wake Time` are labelled `Z`
   (UTC). Compare within one source or convert deliberately; never subtract a `TimeCreated`
   value directly from a `Z` timestamp.
5. **Invisible U+200E marks are in the original timestamps.** `Sleep Time`, `Wake Time` and
   `RTC time` contain left-to-right format marks exported by Windows (80 occurrences in this
   CSV). They are preserved verbatim; string comparisons against clean ISO strings will fail
   unless stripped explicitly, and stripping them is a transformation, not a verbatim copy.
6. **`Event ID 1` is shared by two providers.** Kernel-General 1 is a clock-change record;
   Power-Troubleshooter 1 is the low-power-state resume record with `Wake Source`. Filtering
   by `Id` alone mixes two unrelated event types.
7. **`Kernel-Power 107` carries no wake source.** It only says "The system has resumed from
   sleep." Anyone relying on 42/107 pairs alone cannot distinguish a magic packet from a
   human pressing the power button.
8. **Do not merge with `EQi12_wol_power_state_cycles.csv` by row position.** That CSV has one
   row per cycle (10 rows, S5 and S3); this CSV has one row per Windows event (21 rows, S3
   only). Join on the S3 `Sleep Time` / `Wake Time` timestamps instead.

## Related published pages

- [WOL works from shutdown but fails from sleep](https://homelabtoolkit.com/fix/wake-on-lan-shutdown-works-sleep-fails/)
- [Windows Fast Startup, S4 vs S5 and WOL](https://homelabtoolkit.com/fix/windows-fast-startup-wol-s4-vs-s5/)
- [S5 / PME / RTC wake sources](https://homelabtoolkit.com/fix/acpi-s5-wake-sources-pme-rtc-wol/)
- [USB and network devices missing after sleep](https://homelabtoolkit.com/fix/usb-nic-dropout-after-sleep-mini-pc/)

## Version history

| Version | Date | Change |
|---|---|---|
| 1.0 | 2027-01-02 | Initial release: 21 verbatim Windows event blocks, 18 columns, physical line pointers, 8 documented traps. Append-only. |
