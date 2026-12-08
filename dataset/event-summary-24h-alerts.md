# EQi12 24-hour event alert snapshot

**File:** [`dataset/EQi12_event_summary_24h_alerts.csv`](EQi12_event_summary_24h_alerts.csv)
**Source log:** `stability/EQi12_Event_Summary_24h.txt` (captured 2026-07-11 05:01:58 -07:00)
**License:** CC BY 4.0 · append-only · A/B/C honest boundaries apply.

## What this is

A verbatim transcription of one Windows Event Viewer "Event Summary (last 24h)" capture from the Beelink EQi12, broken into rows so the alert stream can be counted and cited. It is the raw input behind the site's point that a notification feed is mostly noise: **the capture reports 4 system warning/error/critical events and 28 application warning/error/critical events, but 27 of the 28 application entries are `WSL` events with ID 0, a blank `LevelDisplayName` and a blank `Message`.** Only one application row carries text (a Perflib 1008 warning about the BITS performance DLL).

This pairs with the [push-notification comparison](https://homelabtoolkit.com/compare/ntfy-vs-gotify-vs-pushover-mini-pc/): before you pick a delivery service, it helps to know what your host actually emits.

## Schema (11 columns)

| Column | Meaning |
|---|---|
| `record_type` | `summary` (headline counts / provider-count table) or `detail` (one event block) |
| `section` | `header`, `system_count`, `application_count`, `system_provider_count`, `recent_system_details`, `recent_application_details` |
| `captured_local` | Capture timestamp from the source file, with its -07:00 offset, verbatim |
| `source_file` | Relative path of the raw log |
| `time_created_local` | `TimeCreated` field, verbatim (local time, no timezone in source) |
| `event_id` | `Id` field, verbatim |
| `provider_name` | `ProviderName` field, verbatim |
| `level_display_name` | `LevelDisplayName` field, verbatim; **blank is meaningful**, see trap 1 |
| `message_verbatim` | `Message` field, multi-line source text joined with single spaces; blank stays blank |
| `count` | Count for summary rows only |
| `note` | Caveat where needed |

Every field is quoted (RFC 4180); embedded double quotes in messages are doubled. All 39 rows parse to exactly 11 columns.

## A / B / C boundaries

- **A — directly observed:** this is a local Event Viewer capture on the EQi12. Counts, timestamps, provider names, IDs and messages are transcribed from the file, not estimated.
- **B — not applicable:** no component benchmark is inferred from an alert count.
- **C — not tested:** the capture says nothing about notification delivery, alert latency, or any of ntfy / Gotify / Pushover. Do not present this as a measure of a notification tool.

## Known traps (read before citing)

1. **Blank level is not "no severity".** 27 WSL rows have an empty `LevelDisplayName` and empty `Message`. The source still counts them inside "Application warning/error/critical count: 28". Do not relabel them as Information or as errors — the file does not say.
2. **The 28 application count ≠ 28 distinct messages.** It is 27 blank WSL ID-0 entries plus 1 Perflib 1008 warning. Saying "28 distinct application warnings" would misrepresent the source.
3. **4 system events, but 6 detail-looking lines in the provider table.** The table sums 2 + 1 + 1 = 4; the `recent_system_details` section lists the same 4 events individually. Do not add the table counts to the detail rows.
4. **Two DistributedCOM 10016 warnings are near-duplicates.** Both at 3:02:40 AM with identical CLSID/APPID/SID text; they are two logged events, not one event duplicated in transcription.
5. **Times are local with no offset in the detail rows.** Only the capture header carries `-07:00`. Do not assume the `TimeCreated` values are UTC.
6. **The firmware processor-limit message is a 24h cumulative statement.** Kernel-Processor-Power ID 37 says processor 7 was in a reduced state for 86,399 seconds since the last report — that is the source's own wording, not a per-sample measurement.
7. **Provider grouping differs between sections.** The "System events by provider/id" table covers system events only; Perflib and WSL appear under application details. Grouping by provider across both sections is valid only if you keep `section` as a partition.
8. **`Captured` is one instant.** A 24h summary changes as events age out; cite the capture timestamp.

## Citation

> Beelink EQi12 24-hour event alert snapshot (2026-07-11), `eqi12-measurement-data`, CC BY 4.0.
