# EQi12 Software-Transcode Baseline — citable dataset

A row-per-sample record of a **Jellyfin-in-Docker software transcode** run on one Beelink
EQi12 (i3-1215U, 16 GB): an H.264 3840×2160 60 fps 10-second clip transcoded to
1920×1080 with `libx264` (`veryfast`). Nine FFmpeg progress samples are transcribed
verbatim from the source log, alongside the source/output stream metadata needed to read them.

**This is a software-transcode baseline, not a hardware-transcode result.** See the
[honest boundary](#honest-boundary) below — it is the main reason this dataset is published.

- **Verbatim source:** [`codec/EQi12_Jellyfin_4K60_to_1080p_Software_Transcode.log`](../codec/EQi12_Jellyfin_4K60_to_1080p_Software_Transcode.log)
- **Prose conclusion:** [`codec/EQi12_Jellyfin_软件转码基线结论.txt`](../codec/EQi12_Jellyfin_软件转码基线结论.txt)
- **Headline CSV:** [`EQi12_software_transcode_baseline.csv`](EQi12_software_transcode_baseline.csv)

## Cite

> HomeLab Toolkit (2026). *Beelink EQi12 Jellyfin-in-Docker Software Transcode Baseline.* EQi12 Measurement Data. CC BY 4.0.

```bibtex
@misc{eqi12_software_transcode_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 Jellyfin-in-Docker Software Transcode Baseline (H.264 4K60 to 1080p, libx264 veryfast)},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_software_transcode_baseline.csv}},
  note         = {CC BY 4.0. Nine verbatim FFmpeg progress samples; software-only — Docker on this host exposes neither /dev/dri nor /dev/dxg, so no QSV validation.}
}
```

## What is actually measured (category A — direct observation)

All numbers below were read directly from the source log or its conclusion file on this
one machine. They describe **this specific clip, encoder and container**, not a general
transcode benchmark.

| Item | Value as recorded | Source |
|---|---|---|
| Input | H.264, 3840×2160, 60 fps, 10 s, ~108.64 Mbit/s | source log stream header |
| Output | H.264, 1920×1080, 60 fps | source log output stream header |
| Encoder | `libx264`, preset `veryfast` | source log stream mapping |
| Progress samples | `frame=` 31 → 600, `speed=` 0.964x → 2.25x | 9 rows in the CSV |
| Final line | `frame=600 fps=135 ... time=00:00:09.96 bitrate=1919.8kbits/s speed=2.25x` | source log `Lsize` row |
| Completion speed (conclusion) | ~2.25× real time, ~135 fps | conclusion txt |
| Wall time (conclusion) | FFmpeg real 4.436 s for a 10 s clip | conclusion txt |
| Max resident memory (conclusion) | ~742 MiB | conclusion txt |
| Jellyfin container idle memory | ~161 MiB | conclusion txt |

## Field dictionary

| Field | Type | Meaning |
|---|---|---|
| `sample_id` | string | Citation key `SWX-001`…`SWX-009`, in source order. Added for citation only. |
| `raw_source_file` | string | Repository-relative source path. Added for citation only. |
| `frame` | integer | FFmpeg `frame=` count at this progress line (verbatim). |
| `fps` | decimal | FFmpeg `fps=` instantaneous processing rate (verbatim). Note the first sample is `0.0`. |
| `speed_x` | decimal | FFmpeg `speed=` multiple of real time (verbatim, `x` suffix stripped). |
| `bitrate_kb_line` | decimal | The `bitrate=` value **on that progress line** (kbits/s), verbatim. Not the source or output stream bitrate. |
| `source_duration` | time string | Container duration `00:00:10.00`, repeated context field. |
| `source_resolution` | string | Source stream resolution and frame rate, repeated context field. |
| `output_resolution` | string | Output stream resolution, repeated context field. |
| `encoder` | string | Encoder from the stream mapping, repeated context field. |
| `raw_line` | string | The full verbatim progress line. Kept so nothing is lost to parsing. |

## Honest boundary

1. **Software only.** In this deployment, WSL Ubuntu exposes `/dev/dxg`, but Docker Desktop
   containers expose **neither `/dev/dri` nor `/dev/dxg`**. This Jellyfin-in-Docker run therefore
   **cannot validate Intel Quick Sync**; it is `libx264` software transcoding. Do not describe
   these numbers as hardware transcoding or as a QSV baseline. QSV validation on this machine
   used a *separate Windows-native Jellyfin* run — see the concurrent/QSV datasets.
2. **Not comparable to the QSV datasets.** The QSV tests use a different generated clip
   (5-minute 4K60) and a different runtime path. Speed/fps from this 10-second software run
   must not be placed side-by-side with QSV `speed=` figures as if they were the same test.
3. **`bitrate_kb_line` is a per-line FFmpeg progress field,** not the 108.64 Mbit/s source
   stream bitrate (from the header) nor the 1907.13 kb/s final encoder rate (from the
   `[libx264] kb/s:` line). Three different bitrate concepts appear in one log; they are not
   interchangeable.
4. **`speed=` is relative to real time**, and `time=` in a progress line is a media timestamp,
   not wall-clock elapsed. The 2.25× and 135 fps are properties of this clip + preset + machine.
5. **Single run, no error bars.** One clip, one preset, one container. No repeat runs, no
   thermal soak, no varying load. Treat as a reproducible observation, not a distribution.
6. **Conclusion-file figures are labelled by source.** Wall time, max RSS and container idle
   memory come from the prose conclusion txt, not from the 9 progress rows; they are not
   recomputed from the CSV.
7. **Setup was incomplete (as recorded).** The conclusion notes Jellyfin's startup wizard was
   not completed and library/client/subtitle-triggered transcode tests were pending at that
   time. Do not infer a fully configured server from this run.
8. **Category A applies to this machine only.** "We measured" is legitimate for this Beelink
   EQi12. No number here generalises to other hardware, other Jellyfin versions, or other
   media.

## A / B / C data boundary

- **A — directly measured (this EQi12):** every value in the table and all 9 progress rows.
- **B — component-level:** none claimed here. The i3-1215U is the host CPU; its presence is
  context, not a component benchmark.
- **C — not measured:** QSV/hardware transcode in Docker (blocked by device access), repeat-run
  variance, thermal behaviour, client playback quality, subtitle-triggered transcode. No numeric
  values are stated for these.
