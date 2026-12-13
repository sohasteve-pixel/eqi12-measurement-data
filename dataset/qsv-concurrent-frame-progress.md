# QSV concurrent transcode — per-frame FFmpeg progress + reader-lag events

Verbatim transcription of six raw FFmpeg progress logs captured on a **Beelink EQi12**
(i3-1215U / UHD Graphics `8086:46b3`, 16 GB DDR4-3200). Two runs are compared:

- **`qsv_2stream`** — 2 concurrent 4K60 → 1080p60 H.264 QSV transcodes (`Stream1`, `Stream2`).
- **`qsv_4stream`** — 4 concurrent copies of the same transcode (`Stream1`…`Stream4`).

Source is the media timeline `00:05:00.00` 3840x2160 / 60 fps / 108640 kb/s H.264 file
`PLAY_THIS_5MIN_4K60_QSV_TEST.mp4`, decoded and encoded with `h264_qsv` via D3D11VA to a null
output. Every row is copied value-for-value from the raw log; nothing is averaged or inferred.

**CSV:** [`EQi12_qsv_concurrent_frame_progress.csv`](EQi12_qsv_concurrent_frame_progress.csv) — 1157 data rows × 15 columns, CC BY 4.0, append-only.

## What this file is (and is not)

This is **FFmpeg's own progress reporting** (`frame=`, `fps=`, `q=`, `time=`, `speed=`, `elapsed=`)
plus the decoder's `Resumed reading ... after a lag of Ns` events. It is **not** a wall-clock
throughput benchmark, **not** a CPU/GPU utilization trace, and **not** a client-perceived playback
test. The CPU/GPU utilization samples for the same runs live in a **separate dataset**
(`EQi12_qsv_concurrent_samples.csv`) — the two must not be merged into one "performance" number.

## Columns

| Column | Type | Meaning |
|---|---|---|
| `sample_id` | string | Unique row id, `run_stream_type_seq`. |
| `run_id` | enum | `qsv_2stream` or `qsv_4stream`. |
| `stream_id` | enum | `Stream1`…`Stream4` (2-stream run uses 1–2). |
| `record_type` | enum | `frame_progress` = FFmpeg periodic progress line; `final_summary` = terminal `Lsize=` line; `reader_lag` = decoder "Resumed reading" event. |
| `frame` | count | Cumulative frames encoded (`frame=`), blank on `reader_lag`. |
| `fps` | frames/s | FFmpeg's instantaneous encode rate (`fps=`), blank on lag events. |
| `q` | qscale | FFmpeg quantizer (`q=`); 21/22/28/… are values FFmpeg printed, not a quality score. |
| `media_time` | H:MM:SS.ss | Media timestamp (`time=`), not wall-clock. |
| `speed_x` | ratio | FFmpeg `speed=` relative to realtime, **with the `x` stripped** (e.g. `1.01x` → `1.01`); blank on lag events. |
| `elapsed_wall` | H:MM:SS.ss | FFmpeg `elapsed=` wall-clock since that stream started. |
| `lag_seconds` | seconds | Only on `reader_lag`: the `after a lag of Ns` value. |
| `pts` | seconds | Only on `reader_lag`: the `at pts N` value. |
| `rate` | ratio | Only on `reader_lag`: the `with rate N` value (FFmpeg's read-rate recovery). |
| `source_file` | path | Raw log under `codec/`. |
| `raw_line` | string | The complete original log line, verbatim (including `\r`-separated progress segments). |

## Reading the shape of the two runs

- **2-stream run:** final lines report `frame=3600`, `time=00:00:59.96`, `speed=1.01x`,
  `elapsed≈0:00:59.59` on both streams. Steady-state `fps` sits at 60–61, `speed≈1.01x`.
- **4-stream run:** final lines report `frame=3600`, `time=00:00:59.96`, but `speed=0.71x` and
  `elapsed≈0:01:24` — the same media duration took ~41% longer in wall-clock. Steady-state
  `fps` is 43, `speed≈0.71x`.
- **Reader-lag events:** only 1 in the 2-stream run, but **78–79 per stream (315 total)** in the
  4-stream run, with `lag_seconds` climbing from 0.3 s to ~25 s. These are the decoder reporting
  it had to pause and resume reading to stay in sync — direct evidence of decode pressure,
  **not** a transcode failure. All six streams still reached frame 3600 / time 59.96.

## Eight traps (read before citing)

1. **`speed_x` is relative to realtime, not a throughput.** `1.01x` means 1 second of media took
   ~0.99 s wall-clock; it is not MB/s and not frames-per-second of "speed".
2. **`time=` is media time, `elapsed=` is wall-clock.** In the 4-stream run they diverge (~60 s
   media vs ~84 s wall). Never substitute one for the other.
3. **`fps=` here is encode rate in this FFmpeg invocation**, printed per progress tick; early ramp
   and late-tail samples are not the steady state. The min (`0`) and max (`70`) in the 2-stream
   run are startup/tick artifacts, not the operating point.
4. **`reader_lag` rows are events, not samples.** 315 lag events do **not** mean 315 measurements;
   the lag values are cumulative-style read-recovery delays and must not be averaged with frame rows.
5. **Two streams and four streams are separate runs on the same file** — do not treat `Stream1` of
   the 4-stream run as a repeat of `Stream1` of the 2-stream run; they share source media, not load.
6. **`q=` values are the encoder's printed quantizer per tick** (21/22/28 appear repeatedly). They
   are not a constant quality setting and not a PSNR/SSIM score.
7. **This machine only.** All observations are from two physical Beelink EQi12 units. Nothing here
   generalizes to other CPUs, GPUs, or driver versions; no "we tested" claim covers other hardware.
8. **Progress log ≠ playback test.** No client-side buffering, no dropped-frame counter, no audio
   track (logs show `audio:0KiB`). Do not infer "smooth playback for N users" from `speed=1.01x`.

## Source files

`codec/QSV_2streams_Stream1.log`, `...Stream2.log`, `codec/QSV_4streams_Stream1.log` … `Stream4.log`.
Companion dataset for CPU/GPU utilization: `dataset/EQi12_qsv_concurrent_samples.csv`.

## Citation

CC BY 4.0. Cite as: *EQi12 QSV concurrent transcode — per-frame FFmpeg progress and reader-lag
events (2026)*, `sohasteve-pixel/eqi12-measurement-data`, dataset/EQi12_qsv_concurrent_frame_progress.csv.
