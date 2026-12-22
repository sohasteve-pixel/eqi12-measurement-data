# EQi12 Jellyfin HLS Service Chain — citable dataset

A field-by-field, verbatim transcription of a **real Jellyfin HTTP service-chain test**
on one Beelink EQi12 (i3-1215U, 16 GB): a locally generated 4K60 H.264 clip served by
Jellyfin Server 10.11.11 in Docker, requested as a 4K60→1080p60 H.264 8 Mbps HLS TS
stream, with the master playlist, first segment, transcode command items and a container
resource snapshot recorded as printed.

**This is a service-chain and functional-availability record, not a transcode speed
benchmark and not a hardware-acceleration result.** It is the layer missing between the
published FFmpeg per-frame progress dataset (which measures the encoder process) and the
published software-transcode baseline (which measures a bare FFmpeg run). See the
[honest boundary](#honest-boundary) below — it is the main reason this dataset is published.

- **Verbatim source:** [`codec/EQi12_Jellyfin_实际播放转码结果.txt`](../codec/EQi12_Jellyfin_%E5%AE%9E%E9%99%85%E6%92%AD%E6%94%BE%E8%BD%AC%E7%A0%81%E7%BB%93%E6%9E%9C.txt)
- **Headline CSV:** [`EQi12_jellyfin_hls_service_chain.csv`](EQi12_jellyfin_hls_service_chain.csv)

## Cite

> HomeLab Toolkit (2026). *Beelink EQi12 Jellyfin HLS Service Chain (Real 4K60→1080p Request, Docker).* EQi12 Measurement Data. CC BY 4.0.

```bibtex
@misc{eqi12_jellyfin_hls_chain_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 Jellyfin HLS Service Chain: real 4K60-to-1080p H.264 request, Docker, loopback only},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_jellyfin_hls_service_chain.csv}},
  note         = {CC BY 4.0. 30 verbatim fields from one service-chain result; software transcode only, container had no /dev/dri, no Quick Sync claim.}
}
```

## What is actually measured (category A — direct observation)

Every number below was read directly from the single source result file on this one
machine. They describe **this clip, this Jellyfin build and this container**, not a general
Jellyfin benchmark.

| Item | Value as recorded | Source field |
|---|---|---|
| Test date | 2026-07-11 | `TEST_HEADER.date` |
| Server | Jellyfin Server 10.11.11, official Docker image | `SERVICE.server` |
| Bind address | `127.0.0.1:18096`, remote access off, auto port mapping off | `SERVICE.bind_address` |
| Source clip | H.264 SDR 3840×2160 60 fps, ~108.64 Mbps, 10 s | `MEDIA.*` |
| Requested output | 4K60 → 1920×1080/60, H.264, 8 Mbps, HLS TS, 3 s segments | `TRANSCODE_REQUEST.request` |
| Master playlist | HTTP 200; `RESOLUTION=1920x1080`, `FRAME-RATE=60`, `BANDWIDTH=8000000` | `MANIFEST.*` |
| Segments | 4; first segment 823,628 bytes, request 3.77 s | `SEGMENTS.*` |
| Transcode command | `libx264`, `preset veryfast`, scale cap 1920×1080 | `TRANSCODE_CMD.*` |
| Exit code | 0 | `EXIT.code` |
| Container snapshot | CPU 247.34%; memory 232.3 MiB / 7.638 GiB | `CONTAINER_SNAPSHOT.*` |

## A / B / C boundary

- **A — direct observation:** all fields in the CSV are transcribed from the actual
  service result on this host. The CPU and memory values are a point-in-time container
  snapshot, not averaged over the request.
- **B — component context:** the host figures behind the run (i3-1215U 6C/8T, 16 GB
  DDR4-3200, SN540 512 GB) are separate inventory measurements published elsewhere in
  this repo. They are **not** Jellyfin performance numbers and must not be presented as
  such.
- **C — not measured:** Quick Sync hardware transcode. The source explicitly states the
  container mapped neither `/dev/dri` nor a usable Intel GPU device, so no hardware
  acceleration result may be claimed from this run.

## Honest boundary

1. **This is not a speed grade.** "Segment request 3.77 s" is one first-segment wall
   time on loopback, not a playback start-up distribution, not a concurrent-user result.
2. **`BANDWIDTH=8000000` is a playlist tag**, the declared target bitrate of the
   rendition — not a measured network throughput and not the source bitrate (~108.64 Mbps).
3. **`CPU 247.34%` can exceed 100** because the container may use more than one core;
   it is not a percentage of a single core and not an efficiency figure.
4. **`7.638 GiB` is the WSL2 VM ceiling** visible to the container, not the host's
   16 GB of RAM. Do not compare the two as if they were the same memory pool.
5. **`SupportsDirectPlay/DirectStream/Transcoding` are capability flags**, not evidence
   that a particular playback session chose direct play. The requested session here was
   explicitly a transcode.
6. **Version and health are recorded statements from that date.** Jellyfin 10.11.11
   and "healthy" describe the 2026-07-11 run; they say nothing about a current build.
7. **The source is a single result file**, not a repeated trial. One success proves the
   chain worked once; it does not establish reliability, uptime or a pass rate.
8. **The password is deliberately absent.** The source names a local test account but
   states the password is not written into public evidence; that omission is preserved.

## Why publish this layer

The repo already has the encoder-side evidence: the software-transcode baseline
(`EQi12_software_transcode_baseline.csv`, per-frame FFmpeg progress) and the QSV matrix.
What was missing is the **serving side**: did a real HLS request through Jellyfin's HTTP
stack return a valid playlist and segment, and what did the container look like at that
moment? Publishing it verbatim — including the negative hardware boundary — lets a third
party cite "the service chain worked on this date with these exact values" without
inflating it into a performance claim.

Record types in the CSV: `TEST_HEADER`, `SERVICE`, `MEDIA`, `TRANSCODE_REQUEST`,
`MANIFEST`, `SEGMENTS`, `TRANSCODE_CMD`, `EXIT`, `CONTAINER_SNAPSHOT`, `CONCLUSION`,
`BOUNDARY`. Fields are quoted in full; the original Chinese line is retained verbatim in
`as_recorded` for traceability. File is append-only under CC BY 4.0.
