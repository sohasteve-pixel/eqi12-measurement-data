# EQi12 codec test-media generation — exact encoder builds behind the published matrix

**Dataset:** [`EQi12_codec_test_media_generation.csv`](EQi12_codec_test_media_generation.csv)
**Source logs:** `codec/EQi12_Codec_GEN_AV1.log`, `EQi12_Codec_GEN_HEVC_MAIN10.log`, `EQi12_Codec_GEN_VP9.log`, `EQi12_Jellyfin_TestMedia_Generation.log`, `EQi12_Codec_ENC_AV1_QSV_PROBE.log`
**Test bed:** one Beelink EQi12 — Intel Core i3-1215U (6C/8T), 16 GB DDR4-3200, WD PC SN540 512 GB NVMe. Exact software encoder builds and Windows FFmpeg library versions are recorded verbatim in `encoder_version`.
**Compiled:** 2026-12-16 by `scripts/tmp-build-media-gen-dataset-20261216.js`. Every numeric value is a verbatim transcription of one log line; all 6 rows (1 header + 5 data) verified at 17 columns with an RFC4180-aware parser.
**License:** [CC BY 4.0](../LICENSE)

## Why this exists

The [codec QSV matrix](codec-qsv-matrix-with-sources.md) publishes a speed column (H.264 4K60 decode 4.17x, AV1 decode 16.7x, and so on). A bare speed is not reproducible unless you know exactly how the source clips were made. These five logs are the generation side that the matrix's ffprobe metadata did not cover: the software encoder and its version, the `testsrc2` input pattern, the preset/CRF actually applied and the final muxed size. They are the missing provenance layer, published as their own citable asset.

One row is a **negative result**: the AV1 QSV encode probe that returned "Current codec type is unsupported". It is included on purpose — a failed path is still a result, and it is the origin of the matrix's `AV1 encode = Unsupported` row.

## How to cite

> Steve (HomeLab Toolkit), *EQi12 codec test-media generation — exact encoder builds behind the published matrix*, v1.0, 2026.
> Dataset: `eqi12-measurement-data/dataset/EQi12_codec_test_media_generation.csv`. CC BY 4.0.
> https://github.com/sohasteve-pixel/eqi12-measurement-data

BibTeX:

```bibtex
@misc{eqi12_media_gen_2026,
  author       = {Steve (HomeLab Toolkit)},
  title        = {EQi12 codec test-media generation: exact encoder builds behind the published matrix},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_codec_test_media_generation.csv}},
  license      = {CC BY 4.0}
}
```

## Field dictionary

| Column | Meaning |
|---|---|
| `source_file` | Relative path to the verbatim log in the repository |
| `clip` | Short label for the generated source (or the negative probe) |
| `encoder` | FFmpeg encoder actually selected in the log (`libsvtav1`, `libx265`, `libvpx-vp9`, `libx264`, `av1_qsv`) |
| `input_pattern` | `testsrc2=` synthetic pattern for generated clips; a file path for the AV1 QSV probe |
| `resolution` / `pix_fmt` / `fps` | Stream properties from the log's `Input`/`Output` block; `yuv420p10le` marks the 10-bit HEVC source |
| `encoder_version` | Version/banner line copied from the log; for the QSV probe this is the D3D11VA device string |
| `preset_or_crf` | The preset/CRF/target actually in effect; the AV1 row records the M12→M11 warning |
| `output_file` | Output path as written in the log (Windows `C:\...` for the 5-second clips, `/media/...` for the 4K60 clip) |
| `frames` | Final `frame=` count; blank on the aborted QSV probe |
| `final_time` | Final `time=` media timestamp; for the QSV probe this is the *input* duration (5:00) |
| `final_size` | Final `Lsize=` including container overhead; blank on the aborted probe |
| `final_bitrate` | Final line's `bitrate=` average over media duration; `108643 kb/s` on the probe is the input file's stream bitrate |
| `generation_speed` | FFmpeg `speed=` relative to realtime, for the **generation** pass only — not a decode result |
| `elapsed` | Final `elapsed=` wall clock; absent from the 4K60 clip log and the probe |
| `note` | Honest-boundary notes, including the retained negative result |

## A / B / C boundary

- **Level A (directly measured):** these generation runs were executed on the EQi12; frames, sizes, times, speeds and encoder banners are the machine's own log output.
- **Not a hardware benchmark:** all four generated clips were produced by **software** encoders (libsvtav1, libx265, libvpx-vp9, libx264). Their generation speed says nothing about Quick Sync encode/decode capability. The matrix dataset is the QSV layer; this dataset is the source-clip layer.
- **Level C for applications:** no Jellyfin playback, client delivery, subtitle handling or multi-user behaviour is measured here. The AV1 QSV probe is a single unsupported-path observation on this driver/runtime, not a claim about all AV1 hardware.

## Traps for reanalysis

1. **Preset M12 is not M11 as requested.** The AV1 log warns `Svt[warn]: Preset M12 is mapped to M11` and the config line then reads `preset 11`. Report the applied value (11), not the requested 12.
2. **`Lsize` ≠ stream size ≠ `kb/s`.** The AV1 clip's `Lsize=3403KiB` includes muxing; its `video:3401KiB` is the stream, and the final `bitrate=5593.9kbits/s` is an average over 4.98 s of media time. Three different numbers, three different meanings — do not substitute one for another.
3. **`speed=` is relative to realtime.** `3.37x` means one second of media took ~0.3 s to *generate*; it is not throughput and not the decode speed printed in the matrix.
4. **Synthetic pattern, no quality claim.** `testsrc2` is a generated test pattern. These clips verify that a hardware path executes; they are not a visual-quality or real-content comparison.
5. **The 5-minute file is not generated here.** The AV1 QSV probe reads a pre-existing `PLAY_THIS_5MIN_4K60_QSV_TEST.mp4` (5:00, 108640 kb/s). Its `00:05:00.00` is input duration, not an encode result, and it is a different asset from the 10-second 4K60 clip generated by `Jellyfin_TestMedia_Generation.log`.
6. **`5000 kb/s` is a target, not the achieved rate.** The VP9 log configures 5000 kb/s and finishes at an average of 4691.1kbits/s. Keep both columns.
7. **The negative row has blanks by design.** The aborted AV1 QSV encode has no `frame=`, no `Lsize` and no `elapsed` in the log. Empty means the log has no value — do not fill with zero. Exit code -40 lives in the matrix dataset, not this one.
8. **Local paths are environment-specific.** `C:\EQi12_Codec_Evidence\...` and `/media/EQi12_4K60_10s.mp4` are where the files sat on this machine; they are provenance, not portable locations.

## Relationship to other datasets

- [`codec-qsv-matrix-with-sources.md`](codec-qsv-matrix-with-sources.md) — the QSV decode/encode results joined to ffprobe metadata of these exact clips. This dataset is its generation-side provenance.
- [`qsv-60s-transcode-samples.md`](qsv-60s-transcode-samples.md) — a separate 60-second transcode sampling run, not these 5-second generated sources.
- [`jellyfin-qsv-5min-progress.md`](jellyfin-qsv-5min-progress.md) — the 5-minute progress/transfer layer that reads the same kind of long source as the AV1 probe input.
