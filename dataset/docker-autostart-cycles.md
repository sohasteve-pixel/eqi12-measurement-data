# EQi12 Docker autostart cycles — citable dataset

Four reboot-verification cycles from one Beelink EQi12, transcribed verbatim from two
original logs recorded on 2026-07-12 (local time, `-07:00`). The useful finding is **not**
a single "boots in N seconds" number: the same host produced boot-to-check times between
42.74 s and 406.95 s, and the Jellyfin field is blank in three cycles but `Healthy` in
the fourth. Both facts are kept as recorded.

- **File:** `dataset/EQi12_docker_autostart_cycles.csv` (UTF-8, CRLF, all fields quoted)
- **Version:** 1.0 — 2026-12-07
- **Rows:** 4 cycles x 17 columns
- **License:** [CC BY 4.0](../LICENSE) — use, chart, reanalyse, with attribution
- **Canonical URL:** https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_docker_autostart_cycles.csv

## Why this file exists

The two source logs are short but awkward to cite: timings are embedded in free text,
one field is empty rather than `False`, and the two verifications used different
definitions. This CSV gives one row per cycle with the parsed fields **and** the two raw
lines they came from, so a third party can quote a timing and audit the transcription
without guessing.

## How to cite

> Steve (HomeLab Toolkit), *Beelink EQi12 Docker Autostart Cycles*, v1.0, 2026.
> Dataset: `eqi12-measurement-data/dataset/EQi12_docker_autostart_cycles.csv`.
> CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

```bibtex
@misc{eqi12_autostart_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 Docker Autostart Cycles (v1.0)},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_docker_autostart_cycles.csv}},
  note         = {CC BY 4.0}
}
```

## Field dictionary

| Column | Meaning |
|---|---|
| `test_group` | `three_reboot_verification` (3 cycles, scheduled restarts between) or `official_one_reboot_verification` (1 cycle). **Do not average across groups.** |
| `cycle_no` | Cycle number as written in the source log. Restarts at 1 in the second group. |
| `source_file` | Basename of the raw log. |
| `source_path` | Repo-relative path to the raw log. |
| `initialized_at` | Timestamp of the verification session start, verbatim. |
| `logon_check_at` | `LOGON_CHECK` event time, verbatim. |
| `boot_at` | `Boot=` value from the logon line. |
| `boot_to_check_seconds` | `BootToCheckSeconds` — time from boot to the script's logon check. |
| `ethernet`, `ipv4`, `gateway_reachable` | Network state at the recovery check, verbatim (`Up`, `192.168.5.22`, `True`). |
| `boot_to_network_seconds` | `BootToNetworkSeconds`. |
| `jellyfin_state` | `Jellyfin=` value. **Empty string in three cycles** means the source line had no value after `=`; it is not `False`, `Down`, or a failed test. |
| `boot_to_jellyfin_seconds` | `BootToJellyfinSeconds`, recorded even when `jellyfin_state` is blank. |
| `restart_scheduled_at` | `RESTART_SCHEDULED` time where present; empty on the final cycle of each group. |
| `raw_logon_line`, `raw_recovery_line` | Source lines copied verbatim, minus BOM/CR. |

## Evidence boundary

| Class | Meaning | Applies here? |
|---|---|---|
| **A** | Directly measured on the tested EQi12 | Yes — all four cycles |
| **B** | Component benchmark, not an end-to-end result | No |
| **C** | Not measured | No value invented for blank fields |

Everything describes **one machine** (Beelink EQi12, i3-1215U, 16 GB DDR4-3200,
WD PC SN540 512 GB NVMe, Realtek GbE, Windows 11 + Docker Desktop). It is not a claim
about other mini PCs, Linux Docker Engine, Podman, or a different desktop login setup.

## Known traps

1. **The timing spread is real.** Boot-to-check was 83.52 / 42.74 / 131.19 s in the
   three-reboot group and 406.95 s in the official one-reboot group — about a 9.5x
   spread. Do not reduce this to an average.
2. **Blank `jellyfin_state` is not a failure.** The three-reboot lines literally read
   `Jellyfin= BootToJellyfinSeconds=...`; the value is absent. The official cycle reads
   `Jellyfin=Healthy`. These are different check definitions, not a regression.
3. **The two groups are different tests.** The first was a three-cycle verification with
   scheduled restarts; the second was a one-reboot verification of the official
   auto-start method. Never pool or average them.
4. **`boot_to_jellyfin_seconds` has no companion state in three rows.** A timestamp
   column is not proof that Jellyfin was healthy.
5. **`gateway_reachable=True` is the script's check**, not a full internet connectivity
   test.
6. **Times use `-07:00` offsets**, as recorded. Do not silently relabel them as UTC.
7. **This is Windows auto-start**, not Linux systemd/quadlet behaviour. It says nothing
   about Docker Engine rootless or Podman boot integration.
8. **BOM/CR were stripped** from the raw lines when transcribing; all field values and
   numbers are unchanged.
