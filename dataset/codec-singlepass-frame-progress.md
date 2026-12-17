# EQi12 single-pass QSV codec tests — per-frame progress and bench lines

**Dataset:** `dataset/EQi12_codec_singlepass_frame_progress.csv` — 54 data rows × 20 columns, verbatim transcription of six individual FFmpeg QSV codec test logs on one Beelink EQi12 (Intel i3-1215U / UHD Graphics, device `8086:46b3`).

**License:** CC BY 4.0. Cite this dataset by its stable path; see `CITE` below.

## What this is

The repository already publishes a QSV **result matrix** (pass/fail, final speed, source metadata) and a **concurrent 2-vs-4 stream** frame-progress file. This dataset is the missing per-test layer in between: the **raw progress ticks and `bench:` CPU/memory lines from each single-pass run**, so a third party can see how each test ramped to its final number instead of trusting a summary. Every `raw_line` is copied character-for-character from the source log; parsed columns are a convenience view on top, never a replacement for the raw text.

Six tests are included, all on a 5-second media clip at 60 fps (300 frames):

| test_id | operation | codec | resolution | final speed (from log) |
|---|---|---|---|---|
| DEC_AV1_QSV_1080P60 | decode | av1_qsv | 1080p60 | 16.7x |
| DEC_H264_QSV_4K60 | decode | h264_qsv | 4k60 | 4.17x |
| DEC_HEVC_MAIN10_QSV_1080P60 | decode | hevc_qsv | 1080p60 | 18.9x |
| DEC_VP9_QSV_1080P60 | decode | vp9_qsv | 1080p60 | 23.3x |
| ENC_HEVC_QSV_MAIN10 | encode | hevc_qsv | 4k60→1080p60 | 1.52x |
| TRANSCODE_H264_TO_H264_QSV | transcode | h264_qsv | 4k60→1080p60 | 2.31x |

## Source files (verbatim)

- `codec/EQi12_Codec_DEC_AV1_QSV_1080P60.log`
- `codec/EQi12_Codec_DEC_H264_QSV_4K60.log`
- `codec/EQi12_Codec_DEC_HEVC_MAIN10_QSV_1080P60.log`
- `codec/EQi12_Codec_DEC_VP9_QSV_1080P60.log`
- `codec/EQi12_Codec_ENC_HEVC_QSV_MAIN10.log`
- `codec/EQi12_Codec_TRANSCODE_H264_TO_H264_QSV.log`

## Column dictionary

| column | meaning |
|---|---|
| test_id | Stable identifier for one of the six runs. |
| operation | `decode`, `encode` or `transcode`, from the `Stream mapping` line. |
| codec | FFmpeg QSV codec named in the mapping (`h264_qsv`, `hevc_qsv`, `vp9_qsv`, `av1_qsv`). |
| resolution | Short label; the exact pixel dimensions are in the SOURCE raw line. |
| record_type | `SOURCE`, `DEVICE`, `STREAM_MAP`, `PROGRESS`, `MUX`, `BENCH_CPU`, `BENCH_RSS`. Partition key — do not average across types. |
| frame | FFmpeg cumulative frame counter on a PROGRESS line (blank otherwise). |
| fps | Instantaneous fps reported by FFmpeg at that tick (blank if `0.0`). |
| q | FFmpeg q value; `-0.0` on decode runs is FFmpeg's native placeholder, not a quality score. |
| size_field | Whether the line used `size=` or `Lsize=` plus its value. |
| media_time | FFmpeg `time=` — a **media timestamp**, not wall-clock. |
| bitrate | FFmpeg `bitrate=` value; `N/A` means not applicable, not zero. |
| speed | FFmpeg `speed=` multiplier at that tick (relative to real time). |
| elapsed_s | Wall-clock `elapsed=` from the log, converted to seconds. |
| utime_s / stime_s / rtime_s | `bench:` user / system / real CPU seconds (BENCH_CPU rows). |
| maxrss_kib | `bench: maxrss` peak resident set, KiB (BENCH_RSS rows). |
| device_id | D3D11VA device `8086:46b3` (Intel UHD Graphics), back-filled to all rows of the test. |
| source_line | Source log filename, verbatim. |
| raw_line | The complete source line, verbatim — the authoritative value. Parsed columns may be blank where the log omitted a field. |

## A / B / C honesty boundaries

- **A (measured here):** all frame counts, speeds, elapsed times, `bench:` CPU seconds, `maxrss` and the D3D11VA device ID are direct observations from these six runs on this one EQi12.
- **B (component-level):** these are FFmpeg/QSV codec-engine results on a fixed 5-second clip. They are **not** an end-to-end Jellyfin session, not a playback test, and not a multi-stream capacity figure. Do not present any speed here as "Jellyfin can serve N users".
- **C (not tested):** no wattage, thermals, power draw or client-side responsiveness is recorded in these logs. The filename `PLAY_THIS_5MIN_4K60_QSV_TEST.mp4` is a 5-minute source file, but these six runs only decode/encode a 5-second slice (300 frames); no 5-minute run is captured here.

## Traps for reusers

1. `speed=` is relative to real time on a 60 fps clip; a decode at 23.3x is not 23.3x the throughput of another codec's encode — different operations and different output sizes.
2. `time=` is a media timestamp (00:00:05.00 = end of the 5-second clip); only `elapsed=` is wall-clock. Do not compare them directly.
3. `Lsize=N/A` and `bitrate=N/A` mean not applicable — never coerce to 0.
4. `fps=0.0` appears on the first tick of each run (accumulator not yet warmed); it is not a stall. The ENC and TRANSCODE ticks show the ramp from 0.827x / 1.8x to 1.52x / 2.31x.
5. Decode runs print `q=-0.0` (no encoder q). Only encode/transcode print a real q (e.g. 21.0 / 28.0), which varies per tick — do not average it as a single quality setting.
6. `maxrss` differs 10-fold across runs (145,960 KiB AV1 decode vs 443,832 KiB HEVC encode). Peak memory is a property of the specific operation, not a constant of the machine.
7. The six logs share device `8086:46b3` but were captured at different times; do not treat them as one simultaneous benchmark. Concurrent behaviour is in a separate dataset (`EQi12_qsv_concurrent_frame_progress.csv`).
8. `bench: utime/stime/rtime` are CPU accounting from the FFmpeg process, not whole-system utilisation; `rtime` ≈ wall-clock only for that process.

## CITE

Sohe9. *EQi12 single-pass QSV codec tests — per-frame progress and bench lines* (54 rows × 20 columns). `eqi12-measurement-data`, dataset `codec-singlepass-frame-progress`, December 2026. CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data
