# EQi12 Container Recovery & Backup-Restore Drill — citable dataset

Row-per-observation transcription of the 2026-07-13 container restart / persistence / backup /
restore drill on the tested Beelink EQi12: three container restarts with measured ready times,
the first-pass backup/restore export (including a failed Redis restore), the corrected
binary-safe result, post-test cleanup counts, and the before/after container health states.
Values are copied verbatim from the eight raw exports; nothing is averaged, deduplicated or
reconstructed. A `record_type` partition key keeps the different observation classes in one
file without letting a third party join or compare across classes by accident.

- **File:** `dataset/EQi12_container_recovery_drill.csv` (UTF-8, comma-separated, all fields quoted)
- **Version:** 1.0 — 2026-12-04
- **Rows:** 47 observations, 7 columns
  (`RESTART_PERSISTENCE` 9 / `BACKUP_RAW` 5 / `BACKUP_CORRECTED` 4 /
   `FINAL_CONTAINER` 9 / `FINAL_CLEANUP` 2 / `FINAL_HEALTH` 3 /
   `BASELINE` 12 / `TIMELINE` 3)
- **Source exports:** `docker/EQi12_Recovery_00_TIMELINE.txt`, `_01_BASELINE.txt`,
  `_03_POSTGRES_CREATE.txt`, `_04_RECOVERY_RESULTS.csv`, `_05_BACKUP_RESTORE_RESULT.txt`,
  `_06_FINAL_RESULT.txt`, `_07_FINAL_HEALTH.txt`, `_08_CORRECTED_CONCLUSION.txt`,
  `_09_COMPACT_SUMMARY.txt`
- **License:** [CC BY 4.0](../LICENSE) — use, chart, reanalyse, with attribution
- **Canonical URL:** https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_container_recovery_drill.csv

## Why this file exists

Most self-hosting backup advice reports only a clean "restore passed" line. The interesting
fact here is the opposite: the first Redis restore **failed** (`RedisRestoreMatch=False`),
and the failure was in the test harness — a PowerShell text pipeline appended one newline
byte to a binary DUMP payload — not in Redis or the data. The corrected binary-safe attempt
passed. Keeping both the failed and the corrected records in the same file lets a reader
verify that claim instead of trusting a summary.

The file also keeps three untidy facts verbatim: nginx's `Persistence` field is the text
`configuration reloaded` while PostgreSQL and Redis report `True`; the final-result capture
shows all three containers at `HEALTH=starting` while a later health export shows all three
`healthy`; and the first-pass `RedisRestoreMatch=False` is never overwritten with a `True`
in the raw first-pass export — the corrected pass exists only in the conclusion files.
A dataset that silently harmonised those would be easier to quote and harder to audit.

## How to cite

> Steve (HomeLab Toolkit), *Beelink EQi12 Container Recovery & Backup-Restore Drill*, v1.0, 2026.
> Dataset: `eqi12-measurement-data/dataset/EQi12_container_recovery_drill.csv`.
> CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

```bibtex
@misc{eqi12_recovery_drill_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 Container Recovery and Backup-Restore Drill (v1.0)},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_container_recovery_drill.csv}},
  note         = {CC BY 4.0. 47 verbatim observations of a 2026-07-13 three-container restart and backup/restore drill, including the failed first Redis restore and its corrected binary-safe retry.}
}
```

## Field dictionary

| Column | Meaning |
|---|---|
| `record_type` | Partition key. **Do not compare or join across these groups** — they are different objects from different exports. |
| `source_file` | Raw export file this row came from, verbatim filename. |
| `source_row` | 1-based row number within that source file for this `record_type`, for line-by-line tracing. |
| `subject` | The container, metric name or timeline event the row describes. |
| `metric` | Field name as exported (`Ready`, `RecoverySeconds`, `Persistence`, `HEALTH`, `STATUS`, `RESTARTS`, `POLICY`, etc.). |
| `value_raw` | Verbatim value as a string. **Do not sort numerically without casting** (e.g. `0.66` vs `0.833`). |
| `note` | Scope/interpretation note attached to the observation; not a measurement. |

## Evidence boundary (A / B / C)

| Class | Meaning | May appear here? |
|---|---|---|
| **A** | Directly measured on the tested Beelink EQi12, with raw data | Yes — every value is verbatim from the raw exports |
| **B** | A component benchmark used for capacity reasoning, not an end-to-end result | No |
| **C** | Not measured | No — no value at all is stated for unmeasured things |

Scope limits for reuse:

- One drill, one day (2026-07-13), one machine: Beelink EQi12 (i3-1215U, 16 GB DDR4-3200,
  WD PC SN540 512 GB NVMe, 2x Realtek GbE, Intel AX200), Windows 11 with Docker Desktop,
  running `nginx:alpine`, `postgres:17-alpine` and `redis:8-alpine` in a test compose stack.
  These are not claims about other machines, container versions or orchestrators.
- This is a **single drill**, not a reliability distribution. Three container restarts are not
  a measurement of uptime, and 0.66/0.833/2.042 s are ready times for individual containers
  after a restart — **not** cold-boot times and not the same event as the AC-loss (`State After
  G3`) recovery cycles in `EQi12_ac_restore_g3_cycles.csv`. Do not merge or average them.
- `Backup_CORRECTED` rows are qualitative PASS/INVALID outcomes transcribed from the
  conclusion files. They carry **no invented timing or byte counts** — the corrected Redis
  attempt's byte count is not present in any raw export and is therefore blank here.
- No WAN-side reachability, attack or penetration test was performed. This is a local
  recovery/restore drill, not a security audit.

## Known traps in the raw artifacts

1. **The failed Redis restore is retained, not overwritten.** `BACKUP_RAW` keeps
   `RedisRestoreMatch=False` from the first-pass export; `BACKUP_CORRECTED` records the
   corrected binary-safe retry as PASS. Reporting only the PASS loses the reason the drill
   is worth citing; reporting only the FAIL misstates it as a Redis or data failure.
2. **The failure was a transport artifact, not data loss.** A PowerShell text pipeline appended
   one newline byte to the binary DUMP payload; removing that byte before RESTORE made it pass
   with the marker matched. Attributing the FAIL to Redis or to corrupted application data
   is wrong.
3. **`RedisBase64Bytes=82` is a Base64 string length, not a dataset size.** Do not present 82
   as the size of the Redis data set or compare it with `PostgresDumpBytes=1344` as if both
   were raw byte counts of comparable objects.
4. **`Persistence` is not a boolean column.** nginx exports the text `configuration reloaded`;
   PostgreSQL and Redis export `True`. Forcing the column to bool corrupts the nginx row.
5. **`HEALTH=starting` and `HEALTH=healthy` are both correct — at different times.** The
   `FINAL_CONTAINER` rows come from the final-result capture (all `starting`); `FINAL_HEALTH`
   is a later export (all `healthy`). Collapsing them into one state drops a real observation.
6. **The session marker appears in two files.** `TIMELINE` records it once from
   `_00_TIMELINE.txt`; `_06_FINAL_RESULT.txt` prints the same marker on its own line after
   `Marker:`. It is one session identifier, not two.
7. **The START/END timestamps are in UTC-07:00 and are wall-clock offsets, not durations.**
   The `RecoverySeconds` values are separate per-container measurements; do not derive them
   by differencing the timeline or summing the three ready times.
8. **The PostgreSQL marker table setup is not a backup result.** `_03_POSTGRES_CREATE.txt`
   (`CREATE TABLE`, `INSERT 0 1`) is the setup step that created the one marker row later used
   to verify the restore. Counting it as a separate validation doubles the evidence.
9. **Cleanup counts of 0 are verification results, not empty databases.** `Cleanup PostgreSQL
   temp DB count: 0` and `Cleanup Redis DB15 size: 0` confirm the temporary restore targets
   were removed; they say nothing about the production database contents.
