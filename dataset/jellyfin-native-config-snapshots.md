# EQi12 Jellyfin native Windows QSV enablement — configuration snapshots and API provenance (CC BY 4.0)

**CSV**: [`EQi12_jellyfin_native_config_snapshots.csv`](EQi12_jellyfin_native_config_snapshots.csv) — 59 verbatim rows × 7 columns, RFC4180-validated, all fields quoted.

This dataset fills the **configuration-provenance layer** that sits between the QSV capability matrix and the Jellyfin HLS serving-chain record. It transcribes the native Windows Jellyfin 10.11.11 API snapshots captured on 2026-07-13 when `HardwareAccelerationType` was switched from `none` to `qsv`, plus the library definition, the 4K60 test item registered in that library, the two loopback active sessions, and — in a clearly separated partition — the Docker container's `/System/Info/Public` snapshot.

**Important**: this is a **configuration and API snapshot dataset, not a performance benchmark**. It documents which settings were changed and what the server reported; it contains no frame rate, transcode speed, CPU load or wattage result.

## Field dictionary

| Column | Meaning |
|---|---|
| `record_type` | Partition key: `ENCODING_DELTA`, `ENCODING_UNCHANGED_CONTEXT`, `LIBRARY_CONFIG`, `TEST_MEDIA_ITEM`, `ACTIVE_SESSION`, `DOCKER_PUBLIC_INFO`. Do not average or merge across partitions. |
| `field` | Exact JSON key path or array index path from the source file, with `.before` / `.after` suffix on the two changed keys. |
| `value` | Verbatim value copied from the source JSON (booleans, integers, strings, or compact JSON arrays for `HardwareDecodingCodecs`). Empty string where the source is empty. |
| `source_file` | File basename under `codec/` in this repository. |
| `source_line` | 1-based physical line number of the first line containing the key in that source file, for direct verification. |
| `note` | Boundary or interpretation note; states explicitly what the value does **not** prove. |
| `grade` | `A` for verbatim transcription of our own EQi12 snapshot. No B or C extrapolations are included. |

## Exact before/after delta

Across the 43 keys of `EQi12_JellyfinNative_Encoding_Before.json` and `EQi12_JellyfinNative_Encoding_After.json`, **only two keys changed**:

| Key | Before | After |
|---|---|---|
| `HardwareAccelerationType` | `none` | `qsv` |
| `HardwareDecodingCodecs` | `["h264", "vc1"]` | `["h264", "hevc", "mpeg2video", "vc1", "vp9", "av1"]` |

All other 41 keys — including `QsvDevice: ""`, `VaapiDevice: "/dev/dri/renderD128"`, `EnableTonemapping: false`, `H264Crf: 23`, `EncodingThreadCount: -1` — are identical. The `HardwareDecodingCodecs` array is an **enabled-codec setting**, not proof that each codec decoded successfully; the separate QSV matrix and codec logs hold the actual pass/fail results.

## Citation (BibTeX)

```bibtex
@dataset{eqi12_jellyfin_native_config_2026,
  title  = {Beelink EQi12 Jellyfin Native Windows QSV Enablement: Configuration Snapshots and API Provenance},
  author = {homelabtoolkit.com},
  year   = {2026},
  month  = {12},
  note   = {CC BY 4.0; 59 verbatim rows from native Windows Jellyfin 10.11.11 API snapshots captured 2026-07-13, plus a separated Docker /System/Info/Public snapshot},
  url    = {https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_jellyfin_native_config_snapshots.csv}
}
```

## A/B/C honesty boundary

- **A — directly observed on our EQi12**: every row in this CSV is a verbatim transcription of our own JSON snapshots, with source file and physical line number.
- **B — component-level, not application result**: none. The media item's `108640528` bps video stream and `135804516` byte file size describe the synthetic test file, not playback or transcode performance.
- **C — not measured here**: build/transcode speed, GPU utilisation, per-codec decode success, latency and power draw are absent from these seven files. Do not infer them from a config flag.

## Eight traps for anyone reusing this data

1. **Two different Jellyfin servers in one CSV.** The native Windows snapshots belong to `ServerId: 0a47d3dc3d1b430ba71655411d20e358`; `EQi12_Jellyfin_Public_System_Info.json` belongs to the Docker container `172.19.0.2:8096`, `ServerName: 88ca65e6476c`, `Id: 0734debcf23d4b80beba320cc8221c7c`. They are separated by `record_type` and must never be merged into one server timeline.
2. **`VaapiDevice` is a Linux path on a Windows install.** `/dev/dri/renderD128` persists unchanged in both snapshots; it is a leftover default, not evidence that VAAPI was used on Windows.
3. **`QsvDevice` stays empty (`""`) after enabling `qsv`.** That is the actual captured state; do not fill in a device path.
4. **An enabled codec is not a passed codec.** `av1` and `vp9` appear in `HardwareDecodingCodecs.after` because the list was expanded; the AV1 QSV encode probe still fails in the separate codec matrix. Check `EQi12_codec_qsv_matrix_with_sources.csv` for outcomes.
5. **`RunTimeTicks` uses 100 ns ticks.** `100000000` is 10 seconds, not 100 seconds or 100 milliseconds.
6. **`Bitrate` (108,643,612 bps) and `MediaStreams[0].BitRate` (108,640,528 bps) are different fields** from different JSON objects; both are declared metadata for the MP4 container/stream, not measured network throughput.
7. **Both active sessions are loopback (`127.0.0.1`) test clients.** `NowPlayingQueue` has length 1 on the Jellyfin Web session and 0 on the `EQi12-QSV-Test` client; `PlayState` has no playback position or transcode decision, so this snapshot cannot establish that a transcode happened.
8. **UTF-8 BOM on every source JSON.** Parsers must strip `U+FEFF` (the build script does), and `source_line` counts from the first physical line of the file including the BOM line.

## Related datasets

- [`codec-qsv-matrix-with-sources.md`](codec-qsv-matrix-with-sources.md) — QSV pass/fail matrix and generated clip provenance.
- [`jellyfin-hls-service-chain.md`](jellyfin-hls-service-chain.md) — Docker Jellyfin 10.11.11 HLS serving-side chain (no `/dev/dri` mapped).
- [`docker-run-context-provenance.md`](docker-run-context-provenance.md) — Docker web-stack run context and pinned Jellyfin digest.
- [`software-transcode-baseline.md`](software-transcode-baseline.md) — Docker software transcode baseline (`/dev/dri` absent).

Data and logs: CC BY 4.0. Use freely with attribution to this repository or homelabtoolkit.com.
