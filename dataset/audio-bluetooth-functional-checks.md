# EQi12 — 3.5 mm and Bluetooth functional checks (verbatim transcript)

**Dataset:** [`EQi12_audio_bluetooth_functional_checks.csv`](EQi12_audio_bluetooth_functional_checks.csv)
**License:** CC BY 4.0 (see repository `LICENSE`). Append-only: add rows, never rewrite existing ones.
**Source session:** 2026-07-12, one Beelink EQi12 (Intel Core i3-1215U, 16 GB DDR4-3200, Windows 11) and one OPPO Enco R2 headset.
**Source file:** `misc/EQi12_音频与蓝牙功能测试结果_2026-07-12.txt` (Chinese lab note, 14 lines).
**Compiled:** 2026-12-03. Every `source_line` is copied verbatim from the lab note; one original line describing both 660 Hz and 880 Hz checks is split into two rows (audio.03 / audio.04), and one line describing Bluetooth device + AVRCP is split into two rows (bt.01 / bt.02). No result was inferred or upgraded.

## What this is

A pass/fail transcript of **functional checks only**: does Windows expose the expected endpoint, do the left and right channels produce audible tones, does a headset microphone record and play back, and do the same checks pass over Bluetooth with an OPPO Enco R2. Twelve rows: five 3.5 mm checks and seven Bluetooth checks.

This is useful as a citation when arguing that a mini PC is usable as a headless server with local audio diagnostics, or as evidence of which profiles a specific Windows build exposed. It is **not** an audio-quality measurement.

## Field dictionary

| Column | Meaning |
|---|---|
| `check_id` | Stable identifier (`audio.*` = 3.5 mm path, `bt.*` = Bluetooth path). |
| `date` | Source test date, verbatim `2026-07-12`. |
| `device` | EQi12 host or the headset under test. |
| `transport` | `3.5mm` or `Bluetooth`. |
| `endpoint_or_profile` | Windows endpoint / audio profile named in the source note. |
| `check` | Normalised description of the check. |
| `result` | `OK` — verbatim `状态OK` / user confirmation in the source. |
| `evidence_type` | How the source supports the result. `human listening confirmation` = the note explicitly says the user heard it; `OS endpoint state` / `OS profile state` = Windows endpoint state; `functional check (result only in source)` = the note records a pass without detailing the method. |
| `source_line` | Verbatim source line (Chinese), retained so a reader can audit the split. |
| `source_file` | Relative path of the raw artifact in this repository. |

## Known traps (read before reusing)

1. **"OK" means the check passed, not a quality score.** No SNR, THD, frequency response, bit depth or sample rate was captured. Do not quote this dataset as an audio benchmark.
2. **Four rows rest on human listening**, not instrumentation (audio.03–05, bt.06–07). They are A-level for "the user confirmed audibility", not for any numeric audio property.
3. **Two source lines were split into two rows each** (660/880 Hz; device/AVRCP). The split is bookkeeping; it does not represent two independent test sessions. Count 12 checks, not 12 sessions.
4. **The Bluetooth headset is one specific model** (OPPO Enco R2). Its codec, firmware, and the adapter/driver on the EQi12 are not recorded. No result generalises to other headsets or Bluetooth adapters.
5. **Hands-Free and Headset inputs pass, but call quality was not measured.** A pass here means the endpoint existed and the recorded speech could be played back, not that a remote party heard it clearly.
6. **AVRCP is a profile state, not a sound test.** Do not merge bt.02 with the stereo-output rows into a single "Bluetooth audio quality" claim.
7. **The note is in Chinese and has no timestamps.** The date is session-level; no per-check duration or ordering beyond the source line order can be claimed.
8. **This is not a server-workload result.** It says nothing about latency, jitter, or whether audio survives sleep/WOL cycles — those were separate experiments in `network/` and `power/`.

## A / B / C boundary

- **A (direct observation):** endpoint/profile presence and the explicitly user-confirmed listening and recording checks on this one host and headset.
- **B (component-level):** the Realtek endpoint and Bluetooth adapter are components of the tested host. Do not present these checks as an application result (e.g. a VoIP server or media stack) without testing that application.
- **C (not tested):** audio quality metrics, codec negotiation, Bluetooth range, latency, multi-device behaviour, other headsets, sleep/wake audio persistence. No number for these appears here.

## Citation

> Beelink EQi12 measurement archive (2026). *EQi12 — 3.5 mm and Bluetooth functional checks (verbatim)*. `dataset/EQi12_audio_bluetooth_functional_checks.csv` and `dataset/audio-bluetooth-functional-checks.md`, CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

Related datasets: [headline measurements](EQi12_headline_measurements.csv), [memory diagnostic events](memory-diagnostic-events.md), [Windows port audit snapshot](windows-port-audit-snapshot.md).
