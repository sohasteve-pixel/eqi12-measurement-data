# EQi12 — 60-second QSV transcode FFmpeg progress & ffprobe provenance (verbatim)

**Dataset:** [`EQi12_qsv_60s_ffmpeg_progress.csv`](EQi12_qsv_60s_ffmpeg_progress.csv)
**License:** CC BY 4.0 (see repository `LICENSE`). Append-only: add rows, never rewrite existing ones.
**Source session:** 2026-07-13, one Beelink EQi12 (Intel Core i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe).
**Source file:** `codec/EQi12_QSV_4K60_to_1080p60_60s_Result.txt` (lines 2–3, 19–40, 52–74).
**Compiled:** 2027-01-01 by `scripts/tmp-build-qsv60-ffmpeg-progress-20270101.js` in the site workspace; all fields quoted and re-parsed with an RFC4180 state machine (44 lines including header, 15 columns, 0 malformed rows).

## What this is

The **progress / output-metadata layer** of the same 60-second Intel Quick Sync Video transcode whose per-sample CPU/GPU telemetry is in [`EQi12_qsv_60s_transcode_samples.csv`](EQi12_qsv_60s_transcode_samples.csv). While that file transcribes the ~2 s telemetry CSV (31 rows), this file transcribes the FFmpeg `frame=` progress tail embedded in the result file (28 lines, `frame= 2782` → `3600`), the ffprobe stream/format fields of the finished `EQi12_QSV_1080p60_60s.mp4`, the `h264_mp4toannexb` bitstream-filter notice, the muxing-overhead line and the verbatim `Start:` / `End:` timestamps. Values are copied verbatim: no smoothing, unit conversion or recomputation.

This is **A-level data for the host**. It is not a Jellyfin, Plex or browser result, not an application comparison, and not a claim about any other CPU or GPU.

## Field dictionary

| Column | Meaning |
|---|---|
| `record_type` | `SESSION_BOUNDARY`, `FFPROBE_STREAM`, `FFPROBE_FORMAT`, `BITSTREAM_FILTER`, `FRAME_PROGRESS`, `MUX_OVERHEAD` |
| `sample_id` | Stable row key within the file |
| `field` | Source key name for metadata rows; `frame_progress` for progress rows |
| `value` | Verbatim value (frame number for progress rows) |
| `frame`, `fps`, `q`, `size_kib`, `media_time`, `bitrate_kbits`, `speed_x`, `elapsed_wall` | Parsed verbatim tokens from the `frame=` line; blank for non-progress rows. The final line uses `Lsize=` and is still parsed into `size_kib`. |
| `source_line` | 1-based physical line number in `codec/EQi12_QSV_4K60_to_1080p60_60s_Result.txt` for exact jump-back |
| `raw_line` | Verbatim source line (quoting escaped per RFC4180) |
| `source_file` | Repository-relative path of the original artifact |

## Known traps (read before reusing)

1. **The progress tail is a tail, not the whole run.** It starts at `frame= 2782` (`time=00:00:46.33`) and ends at `frame= 3600` (`time=00:00:59.96`); the first ~46 s of FFmpeg progress is not in this file. Do not compute a full-run average or ramp from these 28 lines. For the complete single-pass ramp of shorter codec probes see `EQi12_codec_singlepass_frame_progress.csv` (a different experiment).
2. **`speed=1.01x` is relative to real time, not a codec capability score**, and it is constant across this tail. The wall duration from `Start:` to `End:` is 61.07 s; `elapsed=0:00:59.52` on the final FFmpeg line is smaller because process startup/teardown sits outside the encoder loop.
3. **`time=` is a media timestamp, `elapsed=` is wall-clock.** They track closely here (~0.3–0.5 s apart) but are different axes and must not be merged.
4. **`size=` vs `Lsize=` vs ffprobe `size`:** progress lines report cumulative muxed output (`49152KiB` … `52321KiB` on `Lsize=`), while ffprobe reports final `size: "53576699"` bytes (~51.09 MiB) and `bit_rate: "7143559"` bits/s. FFmpeg's `bitrate=7147.5kbits/s` on the final line and the ffprobe average bitrate are close but not identical fields — do not treat them as two independent measurements.
5. **The bitstream filter notice is real pipeline context.** `[mov,mp4,m4a,3gp,3g2,mj2 @ ...] Auto-inserting h264_mp4toannexb bitstream filter` appears mid-tail (line 52); it is an FFmpeg container adaptation, not a warning or an error.
6. **Output `VideoEncode_Avg: 0%` / `VideoEncode_Max: 0%` (quoted in the companion dataset) belongs to this pipeline configuration**, not to the i3-1215U's inability to encode. See `codec-qsv-matrix-with-sources.md` for supported and unsupported encoders.
7. **A blank `ProcessExitCode` in the source result file is missing metadata**, not a zero exit code and not a failure. It is deliberately not represented as a numeric value here.
8. **Do not merge with concurrent or Jellyfin progress datasets.** `EQi12_qsv_concurrent_frame_progress.csv` (2 vs 4 concurrent streams) and `EQi12_jellyfin_qsv_5min_progress.csv` (Jellyfin 5-minute run) are different runs on different load models; averaging progress lines across them invents a third experiment.

## A / B / C boundary

- **A (direct measurement):** every transcribed progress line, timestamp, ffprobe field and muxing-overhead value from the same EQi12 session.
- **B (component-level):** the QSV engine is a component of the host. These numbers must not be presented as an application benchmark.
- **C (not tested):** power draw during this run, application-level playback or transcode results, other hardware, full-run FFmpeg progress. No number for these appears here.

## Citation

> Beelink EQi12 measurement archive (2026). *EQi12 — 60-second QSV 4K60→1080p60 FFmpeg progress & ffprobe provenance (verbatim)*. `dataset/EQi12_qsv_60s_ffmpeg_progress.csv` and `dataset/qsv-60s-ffmpeg-progress.md`, CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

Related pages: [60-second QSV per-sample telemetry](qsv-60s-transcode-samples.md), [QSV codec matrix with sources](codec-qsv-matrix-with-sources.md), [concurrent QSV frame progress](qsv-concurrent-frame-progress.md).
