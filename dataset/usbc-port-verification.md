# EQi12 — USB-C port verification: no-load power output + adapter data path (verbatim)

**Dataset:** [`EQi12_usbc_port_verification.csv`](EQi12_usbc_port_verification.csv)
**License:** CC BY 4.0 (see repository `LICENSE`). Append-only: add rows, never rewrite existing ones.
**Source session:** 2026-07-12, one Beelink EQi12 (Intel Core i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe).
**Source files:** `storage/EQi12_USB-C供电输出_KM003C结果_2026-07-12.txt` (POWER_OUTPUT group), `storage/EQi12_USB-C_SSD_4GiB_Result.txt` + `storage/EQi12_USB-C_vs_FrontUSB-A_1GiB_Control.txt` + `storage/EQi12_USB-C转USB-A转接头性能定位结论.txt` (DATA_THROUGHPUT group).
**Compiled:** 2026-12-12 by `scripts/tmp-build-usbc-port-verification-20261212.js` in this repository. Every numeric value is a verbatim transcription of one source line; column count (8) and quoting were verified on all 28 rows (27 data + 1 header) with an RFC4180-aware parser.

## What this is

Two **independent tests of the same physical USB-C port** on the EQi12, kept in one CSV but separated by `test_group`:

- **POWER_OUTPUT** — a POWER-Z KM003C meter plugged directly into the USB-C port, output no-load, no charger attached, no protocol spoofing. It reports what the port *supplies* to a meter: ~5 V at ~0.04 A = ~0.2 W, protocol shown `DCP`.
- **DATA_THROUGHPUT** — the same EAGET external SSD behind a **USB-C → USB-A adapter**, reading a 4 GiB file (539.1 MiB/s, SHA256 identical) and writing it back (39.23 MiB/s), with a 1 GiB idle retest (39.48 MiB/s overall) and a front-USB-A 1 GiB control (288.97 MiB/s overall).

Each row is one **source line split into metric/value/unit columns**. Values are copied exactly; the only transformations are line→column splitting and translating the Chinese setup/boundary sentences into English (noted as such in the `note` column). No averaging, smoothing, or unit conversion is applied.

This is **A-level data for the host's USB-C port**: read directly from the machine under test. It is not a claim about USB Power Delivery capability, other ports, other SSDs, adapters, or machines.

## Field dictionary

| Column | Meaning |
|---|---|
| `row_id` | `USBC-001`–`USBC-027`, source order |
| `test_group` | `POWER_OUTPUT` or `DATA_THROUGHPUT` — **different experiments, never average across groups** |
| `source_file` | Verbatim relative path of the source file this line came from |
| `date_local` | Local test date/timestamp as written in the source (no timezone conversion) |
| `metric` | The field name from the source line (e.g. `Voltage`, `Write4GiB_MiBs`) |
| `value` | Verbatim value as a string (preserves trailing zeros) |
| `unit` | Unit as stated in the source; `-` for non-numeric fields |
| `note` | Context/translation/boundary note; flags translated setup sentences |

## Known traps (read before reusing)

1. **The two groups are not comparable and must never be averaged.** `POWER_OUTPUT` is a no-load voltage/current snapshot; `DATA_THROUGHPUT` is file-transfer wall-time. They share a physical port, not a metric.
2. **No-load proves almost nothing about PD capability.** The source states explicitly: a no-load reading cannot prove maximum current, maximum power, fixed PD profiles, or PD input capability. `DCP` is what the meter *displayed*, and no protocol spoofing was performed — do not report this as "PD output negotiated" or "max 5 V / 0.2 W output". The 0.198641 W is the meter's own draw, not a port rating.
3. **Directions differ between groups.** In POWER_OUTPUT the EQi12 *supplies* the meter (current EQi12 → meter); in DATA_THROUGHPUT the EQi12 *reads/writes* the SSD. Do not mix "USB-C is an output" with "USB-C is a host data port" in one claim.
4. **The 39 MiB/s write is an adapter-path symptom, not the native port's write ceiling.** The conclusion file states the SSD itself recovers ~299 MiB/s on the front USB-A port (control), so the slowdown is not SSD garbage collection. But it explicitly declines to judge native USB-C write speed: a native-C high-speed SSD or a second qualified adapter would be needed. Do not write "EQi12 USB-C writes at 39 MiB/s."
5. **Read-speed and write-speed rows come from different test moments** (05:49 vs 05:51). They are not a single sequential benchmark; readback hash equality (539.1 MiB/s, matching SHA256) proves integrity, not sustained speed.
6. **`539.1` vs `539.10`**: the raw result file prints `539.1`, the conclusion file rounds/displays `539.10`. Both appear in the source; the CSV keeps the raw `539.1` verbatim.
7. **The two 1 GiB write rows use different denominators.** `WriteCallsMiBs` (39.66) covers the write calls only; `TotalMiBs` (39.48) includes the 0.118 s durable flush. Use the one that matches the question; do not present them as a discrepancy.
8. **The front-USB-A control is a different source file** but the same test family and same SSD. It is included in DATA_THROUGHPUT with its own `source_file` value so it stays self-contained.
9. **Translated fields**: two POWER_OUTPUT rows (`Connection`, `Boundary`) are English translations of Chinese source sentences, flagged in `note`. All numbers are untranslated verbatim values.

## A / B / C boundary

- **A (direct measurement):** every numeric value — KM003C voltage/current/power, all read/write sizes, seconds, MiB/s values, SHA256 strings, and the control figures.
- **B (component-level):** the USB-C port is a component of the host. These numbers must not be presented as an application result (backup tool, media server, container volume) without measuring that application separately.
- **C (not tested):** maximum output current/power, PD fixed profiles, PD input, native USB-C write ceiling, other adapters/SSDs, link-layer negotiated mode, cross-machine comparison. No number for these appears here.

## Citation

> Beelink EQi12 measurement archive (2026). *EQi12 — USB-C port verification: no-load power output + adapter data path (verbatim)*. `dataset/EQi12_usbc_port_verification.csv` and `dataset/usbc-port-verification.md`, CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

Related pages: [USB port throughput runs](usb-port-runs.md), [USB-A slow-port samples](slowport-segment-samples.md), [network transfer runs](network-runs.md), [headline measurements](EQi12_headline_measurements.csv).
