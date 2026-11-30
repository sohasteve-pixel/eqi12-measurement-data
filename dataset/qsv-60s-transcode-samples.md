# EQi12 — 60-second QSV 4K60→1080p60 per-sample telemetry (verbatim)

**Dataset:** [`EQi12_qsv_60s_transcode_samples.csv`](EQi12_qsv_60s_transcode_samples.csv)
**License:** CC BY 4.0 (see repository `LICENSE`). Append-only: add rows, never rewrite existing ones.
**Source session:** 2026-07-13, one Beelink EQi12 (Intel Core i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe).
**Source files:** `codec/EQi12_QSV_4K60_to_1080p60_60s_GPU_CPU.csv` (31 sampled rows), `codec/EQi12_QSV_4K60_to_1080p60_60s_Result.txt` (session summary), `codec/EQi12_QSV_4K60_to_1080p60_60s_ffmpeg.log`.
**Compiled:** 2026-12-01 by `scripts/tmp-build-qsv60-dataset-20261201.js` in the site workspace; column count and quoting verified (32 lines, 11 columns, 0 malformed rows).

## What this is

One continuous 60-second Intel Quick Sync Video transcode: six losslessly concatenated copies of `EQi12_4K60_10s.mp4` converted to `EQi12_QSV_1080p60_60s.mp4`. Each row is a verbatim transcription of one telemetry sample from the original CSV. No smoothing, interpolation or unit conversion has been applied to the measured values. All fields are quoted; commas inside notes are handled by the writer and the output was re-parsed to verify 11 columns on every line.

This is **A-level data for the host**: read directly from the machine under test. It is **not** an application comparison, not a Jellyfin result, and not a claim about any other CPU or GPU.

## Field dictionary

| Column | Meaning |
|---|---|
| `record_type` | Always `sample`; this dataset has no summary rows |
| `run_id` | Stable run key `qsv-4k60-to-1080p60-60s-20260713`; partition key, only one run here |
| `sample_index` | 1–31, in source order |
| `timestamp_iso` | Verbatim sample timestamp with original `-07:00` offset (the lab machine's local zone) |
| `elapsed_seconds` | Verbatim elapsed seconds from the source CSV, ~1.87 to 60.56 |
| `cpu_percent` | Verbatim `CPUPercent` value from the source CSV |
| `video_decode_percent` | Verbatim `VideoDecodePercent` value from the source CSV |
| `video_encode_percent` | Verbatim `VideoEncodePercent` value from the source CSV; zero for the whole run |
| `source_path` | Repository-relative path of the original file |
| `excluded` | `true` for the trailing zero row only, `false` otherwise |
| `notes` | Sampling cadence or the reason for exclusion |

## Source summary, quoted from the result file

- `WallSeconds: 61.07`
- `Samples: 31`
- `CPU_Avg: 22.52%`, `CPU_Max: 45.6%`
- `VideoDecode_Avg: 55.54%`, `VideoDecode_Max: 61.16%`
- `VideoEncode_Avg: 0%`, `VideoEncode_Max: 0%`
- `OutputSHA256: C93A80F91644020BA9881A483CE9A891744BA590B300298C266EE4BD8015B405`
- `ProcessExitCode:` is **blank** in the source result file; it is not zero and not a failure — it was simply never recorded.

## Known traps (read before reusing)

1. **The published averages include the post-exit zero row.** Sample 31 at 60.56 s reads `0 / 0 / 0` because the encoder had already finished in the 61.07 s wall window. Taking all 31 rows reproduces the source `CPU_Avg 22.52%` and `VideoDecode_Avg 55.54%`; excluding the flagged row gives 30 samples with `23.27%` CPU and `57.39%` decode. Both are correct for different questions. State which one you use.
2. **Samples are roughly 2 s apart, not 1 Hz.** Elapsed values run 1.87, 3.95, 5.92 … 60.56. Do not label this a per-second series or resample it as if it were uniform.
3. **`VideoEncodePercent = 0` throughout is a property of this pipeline** (decode plus scaled output path as configured), not a statement that the i3-1215U cannot encode. See the separate codec matrix dataset for supported and unsupported encoders.
4. **Timestamps keep the original UTC offset.** The lab log used `-07:00`; converting to UTC or GMT+8 is a derived value and must be labeled as such.
5. **One source is six concatenated copies of a 10 s clip.** The 60-second duration does not imply six independent tests or six different source files.
6. **A blank `ProcessExitCode` is missing metadata**, not a successful exit code. Do not silently fill it with `0`.
7. **GPU "percent" here is an engine utilisation counter**, not a frame rate, throughput or power figure. It cannot be converted into "how many streams fit" without a separate concurrency test.
8. **Do not merge with the concurrent QSV dataset.** The 2-stream / 4-stream ramp samples in `EQi12_qsv_concurrent_samples.csv` are a different experiment with a different load model; averaging the two would invent a third experiment.

## A / B / C boundary

- **A (direct measurement):** every telemetry value in the CSV and the quoted summary from the same session.
- **B (component-level):** the QSV engine is a component of the host. These numbers must not be presented as a Jellyfin, Plex or browser playback result.
- **C (not tested):** application-level throughput, stream counts beyond this one command, other hardware, power draw during this specific run. No number for these appears here.

## Citation

> Beelink EQi12 measurement archive (2026). *EQi12 — 60-second QSV 4K60→1080p60 per-sample telemetry (verbatim)*. `dataset/EQi12_qsv_60s_transcode_samples.csv` and `dataset/qsv-60s-transcode-samples.md`, CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

Related pages: [QSV codec matrix with sources](codec-qsv-matrix-with-sources.md), [concurrent QSV samples](qsv-concurrent-samples.md), [browser 4K60 decode samples](browser-4k60-decode.md).
