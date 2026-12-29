# EQi12 Docker Web Stack & Jellyfin Run-Context Provenance

**Dataset:** [`EQi12_docker_run_context_provenance.csv`](EQi12_docker_run_context_provenance.csv) — 22 rows × 7 columns, all fields quoted, RFC4180-verified.
**License:** CC BY 4.0, append-only. **Evidence class:** A (verbatim transcriptions of local artifacts), with explicitly labelled derived/interpreted notes.

## What this dataset adds

The published `web-stack-benchmark.md` reports throughput numbers; `long-stability-docker-log-audit.md` reports log aggregates; `lowoverhead-session-summary.csv` and `storage-device-baseline.csv` contain container health snapshots. None of them pins the **exact Jellyfin image digest**, the **pre-benchmark container baseline**, the **exact local test window**, or the **final soak container state** in one citable table. Those provenance details are what a third party needs to reproduce or compare runs honestly, and they were previously buried in seven small source files that no dataset referenced.

## Field dictionary

| Column | Meaning |
|---|---|
| `record_id` | Stable row identifier `PRV-01` … `PRV-22` |
| `record_type` | `IMAGE_PIN`, `CONTAINER_BASELINE`, `TEST_TIMELINE`, `SOAK_FINAL_STATE`, `RECOVERY_VERIFY`, `RUN_BOUNDARY` |
| `source_file` | Path relative to this repository root, copied verbatim |
| `entity` | Container name, service, or artifact being described |
| `field` | Field name; for pipe-delimited baselines, a label derived from column position |
| `value` | Verbatim value from the source, or an explicitly described boundary |
| `note` | Scope, trap, or interpretation — never used to replace a missing source value |

## Record-type partitions

| Partition | Rows | Source |
|---|---|---|
| `IMAGE_PIN` | 1 | `codec/EQi12_Jellyfin_Image_Digest.txt` |
| `CONTAINER_BASELINE` | 9 | `docker/EQi12_DockerWebStack_00_CONTAINER_BASELINE.txt` |
| `TEST_TIMELINE` | 2 | `docker/EQi12_DockerWebStack_00_TEST_TIMELINE.txt` |
| `SOAK_FINAL_STATE` | 4 | `docker/EQi12_LongStability_Docker_Final.txt` |
| `RECOVERY_VERIFY` | 2 | `docker/EQi12_Recovery_03_POSTGRES_CREATE.txt` |
| `RUN_BOUNDARY` | 4 | `network/EQi12_WiFi_Near_Bidirectional.log`, `security/EQi12_Security_08_TEMP_RULES_AFTER.csv`, plus two transcription-scope notes |

## Citation

Plain text:
> HomelabToolkit, EQi12 Docker web stack & Jellyfin run-context provenance, measured 2026-07-12/13, `https://github.com/sohasteve-pixel/eqi12-measurement-data` (`dataset/EQi12_docker_run_context_provenance.csv`, CC BY 4.0).

BibTeX:
```bibtex
@misc{homelabtoolkit_eqi12_run_context_2026,
  title  = {EQi12 Docker Web Stack and Jellyfin Run-Context Provenance},
  author = {HomelabToolkit},
  year   = {2026},
  month  = {12},
  note   = {CC BY 4.0; 22 verbatim provenance rows from July 2026 lab runs},
  url    = {https://github.com/sohasteve-pixel/eqi12-measurement-data}
}
```

## A / B / C evidence boundary

- **A — directly observed:** pinned digest string, container image tags, `docker ps` status/ports strings, START/END timestamps, psql responses, empty temp-rule file.
- **B — derived arithmetic:** the ~3m39.41s wall span between START and END is simple subtraction of two verbatim timestamps, **not** an application benchmark or a measured run duration from a timer.
- **C — not measured here:** CPU, throughput, latency, RAM and wattage. No value in this CSV is an application performance result.

## Eight known traps

1. **Image pin vs mutable tags:** `jellyfin/jellyfin@sha256:aefb67e6…` is an immutable digest, while `postgres:17-alpine`, `nginx:alpine` and `redis:8-alpine` are mutable tags. Do not describe the three baseline images as digest-pinned.
2. **Offset is `-07:00`, not UTC:** both `TEST_TIMELINE` rows carry `-07:00`, consistent with the other July 2026 lab logs. Converting to UTC changes the calendar date (`06:47 -07:00` = `13:47Z`) and must be stated explicitly.
3. **8-hour baseline vs 18-hour soak are different events:** the pre-benchmark baseline says `Up 8 hours (healthy)`; the final soak snapshot says `Up 18 hours (healthy)`. They are not two samples of the same clock and must not be averaged or diffed as uptime growth.
4. **Port scope matters:** `5432/tcp` and `6379/tcp` are container-internal in these captures, while `0.0.0.0:18080->80/tcp, [::]:18080->80/tcp` is published on all host interfaces. The same `18080` binding also appears in the Windows TCP listener audit — that is a cross-check, not a second test.
5. **Truncated `COMMAND` column:** `docker ps` truncates command strings with an ellipsis. The header is transcribed verbatim, but no command text is invented to fill the gap.
6. **`CREATE TABLE` / `INSERT 0 1` are responses, not schemas:** `EQi12_Recovery_03_POSTGRES_CREATE.txt` contains only those two lines; no table name, column list or row payload exists in the source, so none is reconstructed.
7. **Short boundary files are not performance logs:** `EQi12_WiFi_Near_Bidirectional.log` is an 80-byte initialization line with no Mbps values, and `EQi12_Security_08_TEMP_RULES_AFTER.csv` is a 3-byte BOM-only empty file. They are included as run boundaries so no one mistakes them for missing measurements.
8. **Field labels for pipe-delimited lines are derived:** `EQi12_DockerWebStack_00_CONTAINER_BASELINE.txt` has no header row; `name`, `image`, `status` and `ports` labels in this CSV are assigned from pipe position, while every value is copied verbatim.
