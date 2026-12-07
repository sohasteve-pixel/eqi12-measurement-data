# Jellyfin QSV 5-minute transcode progress — field dictionary and citation

**Dataset:** `dataset/EQi12_jellyfin_qsv_5min_progress.csv` · 244 rows · 12 columns

**Source session:** 2026-07-13, one Beelink EQi12 (Intel Core i3-1215U / UHD Graphics 8086:46b3, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe). The transcode is a 4K60 H.264 SDR file (`PLAY_THIS_5MIN_4K60_QSV_TEST.mp4`, 3840x2160, 60 fps, ~108.6 Mbps source) transcoded with `h264_qsv` + `vpp_qsv` scale to 1920x1080 at ~10 Mbps using Jellyfin FFmpeg 7.1.4 with d3d11va/qsv hardware acceleration on a Windows 11 host.

**Source files:**
- `power/EQi12_Power_JELLYFIN_QSV_POWER_VALID_FFMPEG.log` — 221 `frame=` progress lines from the FFmpeg transcode, including the final `Lsize=` line.
- `power/EQi12_Power_JELLYFIN_POWER_CLIENT.log` — 23 `Elapsed=… Bytes=…` lines from the throttled playback client, plus a header block with item id, target bitrate and HTTP 200 response.

## Honest boundary — read this before citing

**These logs contain no wattmeter samples.** Both filenames say "POWER", but the files hold an FFmpeg progress trace and a client byte-counter, not power-meter readings. If you want the power figure published on the site (about 13 W during QSV transcode), cite `power/EQi12_Power_EQi12_功耗测试记录_2026-07-13.txt` and the summary on the site instead — do not attribute a wattage to this CSV. This dataset is the **progress/throughput layer** behind the transcode story: how steadily the encoder ran, how many frames it produced and how fast the client pulled bytes.

Evidence level: **A — directly measured** on our hardware, at the FFmpeg/client layer. It is *not* an application throughput rating, not a Jellyfin "capacity" claim, and not a comparison against any other machine.

## Columns

| Column | Meaning |
|---|---|
| `record_type` | `transcode_progress`, `transcode_final` (the `Lsize=` summary line), or `client_transfer_progress` |
| `source_file` | Raw log the row was transcribed from, relative to the repository root |
| `source_line` | The original line, copied verbatim (including `KiB`, `kbits/s`, `speed=` tokens) |
| `frame` | FFmpeg frame counter; blank for client rows |
| `fps` | FFmpeg instantaneous fps; blank for client rows |
| `q` | FFmpeg quality/quantizer value; blank for client rows |
| `size_kib` | Output size in KiB as FFmpeg printed it; blank for client rows |
| `time_hms` | FFmpeg media timestamp `HH:MM:SS.ss`; blank for client rows |
| `bitrate_kbits` | FFmpeg output bitrate in kbits/s; blank for client rows |
| `speed_x` | FFmpeg speed multiplier (e.g. `2.64` = 2.64x real time); blank for client rows |
| `elapsed_s` | Client elapsed wall time in seconds; blank for FFmpeg rows |
| `bytes_transferred` | Client bytes received at that elapsed time; blank for FFmpeg rows |

## Facts a third party can recompute

- **18000 frames** encoded over `00:04:59.95` of media, final `Lsize=367955 KiB`, final `bitrate=10049.3 kbits/s`, final `speed=2.64x`.
- FFmpeg reported `158–159 fps` and `speed` values in the `2.61x–2.68x` band across the steady portion — the run stayed real time with a wide margin for a single 4K60→1080p60 QSV job on this host.
- The client received bytes monotonically from 1,048,576 B at 0.8 s to 212,860,928 B at 170.3 s. The client line series is **not** the whole file: it is a throttled real-time pull, so do not compute average throughput from first/last bytes and call it a file-transfer benchmark.
- Hardware path from the FFmpeg banner: `Using device 8086:46b3 (Intel(R) UHD Graphics)`, `h264_qsv` encoder, `vpp_qsv` 1920x1080 scale, `-preset veryfast`.

## Known traps (why we publish the messy values)

1. **"POWER" in the filename is misleading** — no watt samples exist in these two files. Say so.
2. **Two different progress clocks** — FFmpeg `time=` is media timestamp; client `Elapsed=` is wall time. They are not the same axis; do not merge the rows into one series.
3. **`speed=` is FFmpeg's relative speed**, not network speed and not a throughput in MB/s.
4. **Leading spaces in `size=`** — FFmpeg pads `size=` values with spaces (`size=  343552KiB`); the parser strips them into `size_kib`, but `source_line` keeps the original spacing.
5. **Two final-ish lines** — one row is tagged `transcode_final` (the `Lsize=` summary). It duplicates a progress point at nearly the same timestamp; keep it labelled, do not average it with the progress rows.
6. **Level A is about the host** — the measurement is honest for this one machine and this one media file; it does not establish what Jellyfin does on other files, concurrent streams or hardware.

## Cite

> sohasteve-pixel/eqi12-measurement-data — Jellyfin QSV 5-minute transcode progress (CC BY 4.0), 2026-07-13.

Site context: `/compare/jellyfin-vs-plex-mini-pc/`, `/lab/beelink-eqi12-jellyfin-qsv/`.
