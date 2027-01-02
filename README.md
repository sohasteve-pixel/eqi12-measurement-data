# Beelink EQi12 — Open Measurement Data

Raw, reproducible measurement data from a real home server build on a **Beelink EQi12 (Intel Core i3-1215U, 16 GB RAM, 1 TB NVMe)**. Every file here is an original artifact captured during lab tests in July 2026 — power logs, codec matrices, Docker stack benchmarks, storage, network and stability evidence. No numbers were invented; the raw logs are the source of the claims on [homelabtoolkit.com](https://homelabtoolkit.com/).

**Why open data?** Because the claims that matter ("12 W idle", "two 4K60→1080p transcodes are not real-time on this box", "one USB-A port is much slower than the others") should be checkable, not just stated. Fork it, rerun the scripts, argue with the numbers.

## Device under test

| Item | Detail |
|---|---|
| Machine | Beelink EQi12, Intel Core i3-1215U (2P+4E, up to 4.4 GHz) |
| RAM | 16 GB |
| Storage | 1 TB NVMe (internal) + external USB SSD in port tests |
| OS | Windows 11 + WSL2 (Ubuntu) / Docker Desktop |
| Measured with | Wall power meter (between wall and PSU), ffprobe/ffmpeg, pgbench, redis-benchmark, winsat, KM003C USB-C meter |

## Repository layout

| Directory | What's inside | Related guide |
|---|---|---|
| `power/` | Idle / load / sleep power logs, 24 h overnight sampling, Jellyfin transcode power | [Home server power cost guide](https://homelabtoolkit.com/build/home-server-power-cost-guide/) · [S5 / PME / RTC wake sources](https://homelabtoolkit.com/fix/acpi-s5-wake-sources-pme-rtc-wol/) · [Mini PC PL1 and PL2 power limits](https://homelabtoolkit.com/fix/mini-pc-pl1-pl2-power-limit-bios/)  · [docker stats monitoring overhead test](https://homelabtoolkit.com/lab/docker-stats-monitoring-overhead-mini-pc/) · [Raspberry Pi 5 vs mini PC (idle watts, sleep and wake)](https://homelabtoolkit.com/compare/raspberry-pi-vs-mini-pc-home-server/) · [Raspberry Pi vs mini PC cost &amp; payback calculator](https://homelabtoolkit.com/tools/raspberry-pi-vs-mini-pc-cost/) · [UPS runtime calculator (idle/load watts to battery minutes)](https://homelabtoolkit.com/tools/ups-runtime-calculator/) |
| `codec/` | Intel QSV encode/decode matrices (H.264, HEVC, VP9, AV1), 4K60→1080p60 transcode logs, 2- and 4-stream concurrency | [Jellyfin Intel QSV setup](https://homelabtoolkit.com/build/jellyfin-intel-qsv-windows/) · [QSV codec matrix](https://homelabtoolkit.com/lab/intel-i3-1215u-qsv-codec-support/) · [Jellyfin QSV calculator](https://homelabtoolkit.com/tools/jellyfin-qsv-calculator/) · [Jellyfin on Windows setup](https://homelabtoolkit.com/build/jellyfin-windows-home-server-setup/) · [Jellyfin vs Plex on a mini PC](https://homelabtoolkit.com/compare/jellyfin-vs-plex-mini-pc/) · [Do you need 2.5GbE? (upgrade decision)](https://homelabtoolkit.com/compare/2-5gbe-vs-gigabit-home-server/) · [4K60 YouTube browser playback test](https://homelabtoolkit.com/lab/mini-pc-4k60-youtube-browser-playback/) |
| `docker/` | Docker Compose stack benchmarks (nginx HTTP, PostgreSQL, Redis), auto-start & AC-loss recovery cycles | [Docker auto-start guide](https://homelabtoolkit.com/build/docker-desktop-auto-start-home-server/) · [AC power recovery](https://homelabtoolkit.com/build/mini-pc-ac-power-recovery/) · [Docker vs Proxmox on the same box](https://homelabtoolkit.com/compare/windows-docker-vs-proxmox-same-mini-pc/) · [Docker compose backup / restore drill](https://homelabtoolkit.com/build/docker-compose-backup-restore-drill/) · [Power outage recovery checklist](https://homelabtoolkit.com/tools/power-outage-recovery-checklist/) · [Self-hosted Google Photos alternative (Immich sizing)](https://homelabtoolkit.com/compare/self-hosted-google-photos-alternative-mini-pc/) · [Self-hosting alternative selector](https://homelabtoolkit.com/tools/self-hosting-alternative-selector/) · [Self-hosted password manager (Vaultwarden sizing)](https://homelabtoolkit.com/compare/self-hosted-password-manager-mini-pc/) · [Homarr vs Homepage vs Dashy (dashboard sizing)](https://homelabtoolkit.com/compare/homarr-vs-homepage-vs-dashy-mini-pc/) |
| `storage/` | Internal NVMe & USB port throughput, SSD idle power, S.M.A.R.T. snapshots | [Storage guide](https://homelabtoolkit.com/build/beelink-eqi12-windows-home-server/) · [NVMe SMART warnings](https://homelabtoolkit.com/fix/nvme-smart-critical-warning-temperature/) · [NVMe SMART warning triage](https://homelabtoolkit.com/tools/nvme-smart-warning-triage/) · [NVMe vs USB SSD over the network](https://homelabtoolkit.com/compare/nvme-vs-usb-ssd-network-share/) · [TrueNAS vs Unraid vs OMV on a mini PC](https://homelabtoolkit.com/compare/truenas-vs-unraid-vs-omv-mini-pc/)  [USB-C adapter write-penalty test](https://homelabtoolkit.com/lab/usb-c-adapter-ssd-write-penalty/) |
| `network/` | Dual 1GbE NIC tests, Wi-Fi 6 two-round bidirectional throughput, WOL from S3/S5 | [Networking results](https://homelabtoolkit.com/hardware/beelink-eqi12/) · [Wake-on-LAN not working](https://homelabtoolkit.com/fix/wake-on-lan-not-working-causes/) · [Realtek NIC troubleshooting](https://homelabtoolkit.com/fix/realtek-r8169-driver-troubleshooting/) · [WOL troubleshooter](https://homelabtoolkit.com/tools/wol-troubleshooter/) · [Fast Startup vs real S5 shutdown](https://homelabtoolkit.com/fix/windows-fast-startup-wol-s4-vs-s5/) · [Dual-Ethernet: choose the WOL port](https://homelabtoolkit.com/build/mini-pc-dual-ethernet-wol-port-selection/) · [WOL checklist generator](https://homelabtoolkit.com/tools/wol-checklist-generator/) · [Devices missing after sleep](https://homelabtoolkit.com/fix/usb-nic-dropout-after-sleep-mini-pc/) · [Network transfer time calculator (uses these anchors)](https://homelabtoolkit.com/tools/network-transfer-time/) · [Jellyfin vs Plex on a mini PC](https://homelabtoolkit.com/compare/jellyfin-vs-plex-mini-pc/) · [Tailscale vs WireGuard vs ZeroTier](https://homelabtoolkit.com/compare/tailscale-vs-wireguard-vs-zerotier-mini-pc/) · [Wi-Fi vs Ethernet for a home server](https://homelabtoolkit.com/compare/wifi-vs-ethernet-home-server-mini-pc/) |
| `stability/` | 12 h 57 m long-run stability, 24 h event summary | [Stability report](https://homelabtoolkit.com/lab/beelink-eqi12-docker-benchmark/) · [Docker home server stability check](https://homelabtoolkit.com/build/docker-home-server-stability-check/) · [Thermal throttling: how to prove it](https://homelabtoolkit.com/fix/mini-pc-thermal-throttling-home-server/) |
| `security/` | TCP listener dump (25 ports / 36 bindings), enabled inbound firewall rules, temp-rule before/after | [Windows home server port audit](https://homelabtoolkit.com/build/windows-home-server-port-audit/) · [Port audit checklist generator](https://homelabtoolkit.com/tools/port-audit-checklist-generator/) |
| `memory/` | Windows Memory Diagnostic scheduled-run results | [Windows Memory Diagnostic guide](https://homelabtoolkit.com/fix/windows-memory-diagnostic-home-server/) · [DDR4 SO-DIMM memory compatibility](https://homelabtoolkit.com/fix/mini-pc-memory-compatibility-ddr4-sodimm/) |
| `wsl/` | WSL2 Ubuntu baseline under the Docker stack | [Inside WSL2: measured baseline](https://homelabtoolkit.com/lab/wsl2-windows-mini-pc-home-server-baseline/) · [Where 16 GB of RAM goes](https://homelabtoolkit.com/lab/mini-pc-home-server-ram-budget/) · [Ubuntu live boot test](https://homelabtoolkit.com/lab/beelink-eqi12-ubuntu-live-boot-test/) · [Install Ubuntu on the EQi12](https://homelabtoolkit.com/build/beelink-eqi12-ubuntu-install-guide/) |
| `misc/` | Audio/BT tests, YouTube 2160p60 GPU decode, reboot cycle logs | [Full EQi12 review hub](https://homelabtoolkit.com/hardware/beelink-eqi12/) · [Lab test footage](https://homelabtoolkit.com/lab/beelink-eqi12-test-footage/) |

> **New to this dataset?** Start with [What 135 measurements on a \$200 mini PC actually show](https://homelabtoolkit.com/lab/mini-pc-home-server-135-measurements/) — the cross-dataset readout with every value's source file.

## Cite this dataset

**[`dataset/EQi12_headline_measurements.csv`](dataset/EQi12_headline_measurements.csv)** is a flat,
machine-readable index of 43 headline A-class measurements — one row per number, with units,
test conditions, evidence class, the raw source artifact and the published page. Use it when you
want to quote or chart a value without parsing the mixed-format logs. Field dictionary, citation
format (plain text + BibTeX), the A/B/C evidence boundary and known traps in the raw artifacts are
in [`dataset/README.md`](dataset/README.md). CC BY 4.0, append-only.

**[`dataset/EQi12_network_transfer_runs.csv`](dataset/EQi12_network_transfer_runs.csv)** is a
row-per-run record of the twelve 4 GiB TCP transfers behind the wired-vs-Wi-Fi finding: both
physical gigabit ports, both directions, local and peer timers, and the two invalidated Wi-Fi
rounds retained with their exclusion reason so the conclusion can be audited. Field dictionary,
the binary-vs-decimal unit trap, citation format and evidence boundary are in
[`dataset/network-runs.md`](dataset/network-runs.md). CC BY 4.0, append-only.

**[`dataset/EQi12_qsv_concurrent_samples.csv`](dataset/EQi12_qsv_concurrent_samples.csv)** is the
row-per-sample CPU and GPU media-engine telemetry behind the "two 4K60 transcodes, not four"
finding: 38 verbatim samples from the 2-stream and 4-stream Quick Sync runs, with ramp/wind-down
samples retained and the >100% counter-sum flagged. Field dictionary, BibTeX, the A/B/C evidence
boundary and the invalid-exit-code trap are in
[`dataset/qsv-concurrent-samples.md`](dataset/qsv-concurrent-samples.md). CC BY 4.0, append-only.

**[`dataset/EQi12_long_stability_samples.csv`](dataset/EQi12_long_stability_samples.csv)** is the
row-per-sample telemetry behind the "12.57-hour run, zero HTTP failures and zero container
restarts" claim: 150 five-minute samples of the HTTP probe, container health/running counts,
restart total, sampled CPU, available memory and disk/network rates, copied verbatim. The
field dictionary, BibTeX, the A/B/C evidence boundary and six known traps (including the
`-07:00` offset, the separate Windows event log warnings and the ~5-minute sampling blind
spot) are in [`dataset/long-stability-samples.md`](dataset/long-stability-samples.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_usb_port_throughput_runs.csv`](dataset/EQi12_usb_port_throughput_runs.csv)** is
the row-per-run record behind the "one USB-A port is ~8–10x slower" finding: the same SSD,
cable and deterministic 50 GiB test file moved across four physical connectors (~301 MiB/s on
three ports vs 36.36 MiB/s on the rear-leftmost), plus three 4 GiB slow-port retest rounds and a
1 GiB write-only control, each in its own `test_group` so unlike payloads cannot be averaged by
mistake. Full SHA256 hashes, the two-segment conservative wall-time note, the robocopy exit-code
trap and the "do not infer a USB generation" scope boundary are in
[`dataset/usb-port-runs.md`](dataset/usb-port-runs.md). CC BY 4.0, append-only.

**[`dataset/EQi12_wol_power_state_cycles.csv`](dataset/EQi12_wol_power_state_cycles.csv)** is the
row-per-cycle record behind the "5/5 shutdown WOL but only 4/5 from sleep" finding: five S5
cold-boot cycles and five S3 sleep cycles, copied verbatim from the raw script logs, with each
S3 wake cross-checked against the Windows Power-Troubleshooter event log. The script alone
reports 5/5 for S3; the retained tenth row shows the fifth wake came from the **Power Button**
~4m50s after sleep, not a magic packet. Field dictionary, BibTeX, the A/B/C evidence boundary
and eight known traps are in [`dataset/wol-power-state-cycles.md`](dataset/wol-power-state-cycles.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_windows_port_audit_snapshot.csv`](dataset/EQi12_windows_port_audit_snapshot.csv)**
is the row-per-record copy of the 2026-07-13 Windows listener and firewall-rule audit: 37 TCP
listening bindings (with the bind address kept, not just the port number) and 169 enabled inbound
allow rules, verbatim from the two PowerShell exports, combined under a `record_type` partition.
Two untidy facts are retained on purpose: the raw export has 37 listener rows while the published
article summarises 36 bindings, and 20 of the 169 rule names are duplicates — so name-based
deduplication gives the wrong count. Field dictionary, BibTeX, the A/B/C evidence boundary and
nine known traps are in
[`dataset/windows-port-audit-snapshot.md`](dataset/windows-port-audit-snapshot.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_monitoring_poll_overhead_samples.csv`](dataset/EQi12_monitoring_poll_overhead_samples.csv)**
is the matched two-run capture (60 samples each, 120 rows) of the same EQi12 on the same
morning: one run called `docker stats` for four containers on every sample, the other used
one batched performance-counter request and captured container state outside the loop.
Verbatim values from the two `power/` CSVs, combined under a `run_id` partition. The
headline is a **+5.00 percentage-point / +29.7% relative** CPU inflation from the polling
method — not from any monitoring product. Field dictionary, citation, the A/B/C boundary
and seven known traps (including used-vs-available memory and the stretched 9.2 s sample
interval) are in [`dataset/monitoring-poll-overhead.md`](dataset/monitoring-poll-overhead.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_browser_4k60_decode_samples.csv`](dataset/EQi12_browser_4k60_decode_samples.csv)**
is the per-second GPU Video-Decode trace for browser 4K60 playback on the tested EQi12 in
Edge: 35 raw H.264 local-file samples (avg 38.58% / max 42.91%) plus two YouTube VP9 2160p60
run summaries (steady 30 s phase avg 25.61% / max 27.64%, zero new dropped frames over 2048
frames). Verbatim counter values under a `run_id` partition. The field dictionary, citation,
A/B/C boundary and six known traps (including the two different YouTube averages and the
250 pre-phase dropped frames kept in the screenshots) are in
[`dataset/browser-4k60-decode.md`](dataset/browser-4k60-decode.md). CC BY 4.0, append-only.

**[`dataset/EQi12_ac_restore_g3_cycles.csv`](dataset/EQi12_ac_restore_g3_cycles.csv)**
is the row-per-record AC power-restore trace from three `State After G3 = S0` cycles on the
tested EQi12: automatic power-on, Ethernet/IPv4 recovery, Jellyfin HTTP 200 and container
start 40.36–40.97 s after boot, all 3/3 PASS. It deliberately keeps cycle 1's incomplete
`COMPLETE_INVALID` read (0 s) next to its authoritative `CORRECTED_VALID` row (241.05 s).
The field dictionary, citation, A/B/C boundary and seven known traps are in
[`dataset/ac-restore-g3-cycles.md`](dataset/ac-restore-g3-cycles.md). CC BY 4.0, append-only.

**[`dataset/EQi12_reboot_5cycles.csv`](dataset/EQi12_reboot_5cycles.csv)**
is the row-per-cycle warm-reboot trace from five consecutive scripted Windows restarts on
the tested EQi12: boot-to-network 43.07–106 s (~2.5x spread on identical hardware),
boot-to-Jellyfin 162.66–226.94 s, all 5/5 unattended. Distinct from the cold AC-loss
(G3) dataset above. The empty `Jellyfin=` field is left blank, not filled, and the raw
`RECOVERY` line's lack of a timestamp is documented. Field dictionary, citation, A/B/C
boundary and seven known traps are in
[`dataset/reboot-5cycles.md`](dataset/reboot-5cycles.md). CC BY 4.0, append-only.

**[`dataset/EQi12_codec_qsv_matrix_with_sources.csv`](dataset/EQi12_codec_qsv_matrix_with_sources.csv)**
joins the seven valid QSV codec tests on the tested EQi12 to the ffprobe metadata of the
exact generated source clips: 1920x1080 60/1, HEVC Main10 `yuv420p10le`, VP9 Profile 0 and
AV1 Main `yuv420p`, 5.000000 s, byte counts matching generation. AV1 decode passes at
16.7x while AV1 encode is genuinely unsupported (exit `-40`, "Function not implemented");
the earlier 0.03 s all-fail argument-error run is retained but flagged excluded. Field
dictionary, citation, A/B/C boundary and seven known traps are in
[`dataset/codec-qsv-matrix-with-sources.md`](dataset/codec-qsv-matrix-with-sources.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_codec_singlepass_frame_progress.csv`](dataset/EQi12_codec_singlepass_frame_progress.csv)**
captures the per-frame `frame=`/`speed=` ticks and `bench:` CPU/RSS lines from the six
individual single-pass QSV logs (AV1 / H.264 / HEVC Main10 / VP9 decode, HEVC encode,
H.264→H.264 transcode), 54 rows × 20 columns with a verbatim `raw_line` for every record.
It shows the ramp to each matrix final (e.g. encode 0.827x → 1.52x) that the result-only
matrix cannot. Field dictionary, citation, A/B/C boundary and eight traps are in
[`dataset/codec-singlepass-frame-progress.md`](dataset/codec-singlepass-frame-progress.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_memory_diagnostic_events.csv`](dataset/EQi12_memory_diagnostic_events.csv)**
is the verbatim, one-row-per-field transcription of one unattended Windows Memory
Diagnostic run on the tested EQi12 (2026-07-13, 16 GB): event 1101's full XML
counters (`CompletionType=Pass`, `NumBadPages=0`, `TestDuration=1074 s`, `TestCount=12`,
4,104,471 pages tested / 2,363 untested), the event 1201 short verdict, and the four
containers healthy after reboot. UTC-vs-local time and the "pass is not 100% coverage"
caveat are documented in [`dataset/memory-diagnostic-events.md`](dataset/memory-diagnostic-events.md)
along with the field dictionary, citation, A/B/C boundary and nine known traps.
CC BY 4.0, append-only.

**[`dataset/EQi12_idle_background_samples.csv`](dataset/EQi12_idle_background_samples.csv)**
is two five-minute background-state runs on the tested EQi12 (60 samples each): one with
per-container Docker polling and one deliberately low-overhead run (CPU 16.87 / 13.39 / 23.05%,
available RAM 5869 / 5756 / 5946 MB). The runs are partitioned by `run_id` and must not be
averaged; the observer overhead caveat is preserved. Field dictionary, citation, A/B/C boundary
and eight traps are in [`dataset/idle-background-samples.md`](dataset/idle-background-samples.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_web_stack_benchmark_runs.csv`](dataset/EQi12_web_stack_benchmark_runs.csv)**
captures one 2026-07-13 session of `nginx:alpine` / `postgres:17-alpine` / `redis:8-alpine` on the
tested EQi12: isolated HTTP (6155–10630 RPS), pgbench (3323–4385 TPS) and redis-benchmark
(146k–167k RPS), plus a three-way mixed run (nginx 7805 RPS avg, pgbench 2083 TPS, host CPU
63.42%). Rows are partitioned by `test_group`; two early synchronous-harness HTTP rows are kept
but marked `excluded` (test-side thread starvation). Field dictionary, citation, A/B/C boundary
and eight traps are in [`dataset/web-stack-benchmark.md`](dataset/web-stack-benchmark.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_qsv_60s_transcode_samples.csv`](dataset/EQi12_qsv_60s_transcode_samples.csv)**
is the verbatim 31-row telemetry series from one 60-second QSV 4K60→1080p60 transcode on the
tested EQi12 (~2 s cadence, CPU / video decode / video encode percentages). The trailing 0/0/0
sample at 60.56 s is retained but flagged `excluded`: the source averages include it, while a
steady-state recomputation over the other 30 rows gives 23.27% CPU / 57.39% decode. Field
dictionary, quoted source summary, citation, A/B/C boundary and eight traps are in
[`dataset/qsv-60s-transcode-samples.md`](dataset/qsv-60s-transcode-samples.md). CC BY 4.0, append-only.

**[`dataset/EQi12_slowport_segment_samples.csv`](dataset/EQi12_slowport_segment_samples.csv)**
is the verbatim 48-row per-segment series from three 4 GiB write+readback rounds on the tested
EQi12's rear-left USB-A port with one EAGET 1TB SSD: 8 progress checkpoints per write and read
phase, 3 rounds, each line copied from `storage/EQi12_USB_SlowPort_3Rounds_Raw.log`. Round means
(39.35–39.75 MiB/s write, 40.95–43.12 read, 3/3 SHA256 match) stay in the summary CSV; this
finer-grained file is for progress-shape questions, not a new speed result. Field dictionary,
quoted round summary, citation, A/B/C boundary and eight traps are in
[`dataset/slowport-segment-samples.md`](dataset/slowport-segment-samples.md). CC BY 4.0, append-only.

**[`dataset/EQi12_audio_bluetooth_functional_checks.csv`](dataset/EQi12_audio_bluetooth_functional_checks.csv)**
is the verbatim 12-row pass/fail transcript from the 2026-07-12 local audio session: 3.5 mm
Realtek endpoints, 660/880 Hz channel checks, headset microphone record/playback, and the
same checks on one OPPO Enco R2 over Bluetooth. Four rows rest on explicitly user-confirmed
listening; no audio-quality number was captured. Field dictionary, evidence types, citation,
A/B/C boundary and eight traps are in
[`dataset/audio-bluetooth-functional-checks.md`](dataset/audio-bluetooth-functional-checks.md). CC BY 4.0, append-only.

**[`dataset/EQi12_container_recovery_drill.csv`](dataset/EQi12_container_recovery_drill.csv)**
is the verbatim 47-row transcription of the 2026-07-13 three-container restart / backup /
restore drill: nginx / PostgreSQL / Redis ready in 0.66 / 0.833 / 2.042 s, pg_dump + temporary
DB restore, nginx config export, and post-test cleanup counts all PASS. It keeps the first
Redis restore `False` next to the corrected binary-safe PASS — the failure was a newline byte
added by a PowerShell text pipeline, not data loss — plus the raw `HEALTH=starting` capture
before the later all-healthy export. Field dictionary, citation, A/B/C boundary and nine traps
are in [`dataset/container-recovery-drill.md`](dataset/container-recovery-drill.md). CC BY 4.0, append-only.

**[`dataset/EQi12_wsl2_ubuntu_baseline_snapshot.csv`](dataset/EQi12_wsl2_ubuntu_baseline_snapshot.csv)**
is the verbatim 212-row field-by-field snapshot of one Ubuntu 26.04 LTS-on-WSL2 baseline
capture: kernel `6.18.33.2-microsoft-standard-WSL2`, the full i3-1215U `lscpu` flag string
and per-vulnerability states, guest RAM of 7.6 GiB (not the host's 16 GB), 23 `df -h` mounts
including the 1007 G root on `/dev/sdf`, the 172.26.180.20/20 NAT interface and the `/dev/dxg`
GPU bridge. It is a configuration snapshot, not a benchmark. Field dictionary, citation,
A/B/C boundary and nine traps are in
[`dataset/wsl2-ubuntu-baseline.md`](dataset/wsl2-ubuntu-baseline.md). CC BY 4.0, append-only.

**[`dataset/EQi12_wifi_bidirectional_runs.csv`](dataset/EQi12_wifi_bidirectional_runs.csv)**
is the verbatim four-row transcription of the 2026-07-12 pure-Wi-Fi 6 bidirectional 4 GiB TCP
test on the AX200 (5 GHz / ch 44 / 802.11ax): valid round 618.37 Mbps up / 870.18 Mbps down
with both Ethernet ports disconnected. The faster 879.35 / 904.32 Mbps round is retained but
`excluded` — its Ethernet cable insertion timing was ambiguous — and the 2402 Mbps link rate
is labelled as a PHY rate, not throughput. Field dictionary, citation, A/B/C boundary and
eight traps are in [`dataset/wifi-bidirectional-runs.md`](dataset/wifi-bidirectional-runs.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_docker_autostart_cycles.csv`](dataset/EQi12_docker_autostart_cycles.csv)**
is a four-cycle verbatim transcription of the 2026-07-12 Windows Docker auto-start
verifications: boot-to-check spans 42.74–406.95 s on the same host, and the Jellyfin field
is blank in three cycles but `Healthy` in the official one-reboot check. Blank is kept blank;
the two test groups are partitioned and never averaged. Field dictionary, BibTeX, A/B/C
boundary and eight traps are in
[`dataset/docker-autostart-cycles.md`](dataset/docker-autostart-cycles.md). CC BY 4.0, append-only.

**[`dataset/EQi12_jellyfin_qsv_5min_progress.csv`](dataset/EQi12_jellyfin_qsv_5min_progress.csv)**
is a 244-row verbatim transcription of a full five-minute Jellyfin QSV transcode: 221 FFmpeg
`frame=` progress lines (18000 frames, 4K60→1080p60 `h264_qsv`, final `speed=2.64x`) plus 23
client `Elapsed=… Bytes=…` transfer lines. Despite "POWER" in the source filenames, these logs
contain **no wattmeter samples** — this is the progress/throughput layer, not a power figure.
Field dictionary, citation, A/B/C boundary and six traps are in
[`dataset/jellyfin-qsv-5min-progress.md`](dataset/jellyfin-qsv-5min-progress.md). CC BY 4.0, append-only.

**[`dataset/EQi12_event_summary_24h_alerts.csv`](dataset/EQi12_event_summary_24h_alerts.csv)**
is a 38-row verbatim transcription of one Windows 24-hour event summary: 4 system
warning/error/critical events and 28 application events — of which 27 are `WSL` ID-0 entries
with blank level and blank message, leaving exactly one text-bearing application warning
(Perflib 1008, BITS performance DLL). Summary counts and provider/id table rows are kept as
`record_type=summary` partitions; blank fields stay blank. Field dictionary, citation, A/B/C
boundary and eight traps are in
[`dataset/event-summary-24h-alerts.md`](dataset/event-summary-24h-alerts.md). CC BY 4.0, append-only.

**[`dataset/EQi12_nvme_smart_baseline.csv`](dataset/EQi12_nvme_smart_baseline.csv)**
is a 28-row field-by-field transcription of one read-only `smartctl 7.5` query on the EQi12's
stock WD PC SN540: instantaneous fields (`Temperature: 38 C`, `Critical Warning: 0x00`) sit beside
the cumulative counters that are easy to miss (`Warning/Critical Composite Temperature Time: 0`).
`Unsafe Shutdowns: 2` is retained and the serial number stays blank per the source note; no
self-test was run. Field dictionary, BibTeX, A/B/C boundary and eight traps are in
[`dataset/nvme-smart-baseline.md`](dataset/nvme-smart-baseline.md). CC BY 4.0, append-only.

**[`dataset/EQi12_software_transcode_baseline.csv`](dataset/EQi12_software_transcode_baseline.csv)**
is a 9-row verbatim transcription of FFmpeg progress samples from a Jellyfin-in-Docker
4K60→1080p H.264 transcode on the EQi12 (`speed=` 0.964x → 2.25x, encoder `libx264 veryfast`).
The hard boundary: Docker containers on this host expose neither `/dev/dri` nor `/dev/dxg`,
so this is a **software-transcode baseline only — not a QSV result** and not comparable with the
separate Windows-native QSV datasets. Field dictionary, BibTeX, A/B/C boundary and eight traps
are in [`dataset/software-transcode-baseline.md`](dataset/software-transcode-baseline.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_usbc_port_verification.csv`](dataset/EQi12_usbc_port_verification.csv)**
is a 27-row verbatim transcription of two independent 2026-07-12 tests of the EQi12's USB-C
port, kept in `test_group` partitions that must never be averaged: **POWER_OUTPUT** is a
POWER-Z KM003C no-load snapshot (~5 V / 0.04 A / 0.2 W, meter showed `DCP`, no protocol spoofing —
explicitly *not* proof of max output or PD capability), and **DATA_THROUGHPUT** is the same SSD
behind a C-to-A adapter (4 GiB read 539.1 MiB/s with matching SHA256, but 39.23 MiB/s write,
vs a 288.97 MiB/s front-USB-A 1 GiB control — the adapter path's one-way write anomaly, not the
native port ceiling). Field dictionary, citation, A/B/C boundary and nine traps are in
[`dataset/usbc-port-verification.md`](dataset/usbc-port-verification.md). CC BY 4.0, append-only.

**[`dataset/EQi12_qsv_concurrent_frame_progress.csv`](dataset/EQi12_qsv_concurrent_frame_progress.csv)**
is a 1,157-row verbatim transcription of six raw FFmpeg per-stream progress logs for **2 vs 4
concurrent 4K60→1080p60 H.264 QSV transcodes** on the EQi12 (i3-1215U / UHD 8086:46b3). Every
`frame=`/`fps=`/`q=`/`time=`/`speed=`/`elapsed=` progress line and every decoder
`Resumed reading ... after a lag of Ns` event is copied value-for-value. Both runs encode 3,600
frames of the same 59.96 s media clip, but the 2-stream run finishes at `speed≈1.01x` / ~59.6 s
wall while the 4-stream run drops to `speed≈0.71x` / ~84 s wall with **315 reader-lag events
(lag climbing 0.3→25 s, only 1 in the 2-stream run)**. This is FFmpeg progress + decoder
sync events — **not** CPU/GPU utilization (that is the separate `qsv-concurrent-samples.csv`),
not a throughput or playback test. Field dictionary, citation and eight traps are in
[`dataset/qsv-concurrent-frame-progress.md`](dataset/qsv-concurrent-frame-progress.md). CC BY 4.0, append-only.

**[`dataset/EQi12_overnight_healthcheck_samples.csv`](dataset/EQi12_overnight_healthcheck_samples.csv)**
is the verbatim 150-sample watchdog transcript from the 2026-07-11 overnight Docker run: every
five minutes an HTTP 200, three healthy containers, three running, zero restarts and an empty
error field. It is a third artifact alongside the resource-counter samples of the same run —
the monitor's own verdict, not a second copy of the CPU/memory data. Published next to the event
summary that reports 4 system and 28 application events in the same period, because "150/150
green" is a liveness signal, not "zero incidents." Field dictionary, citation, A/B/C boundary and
seven traps (including the ~12.6 h observed span vs the filename's 24 h, and the non-overlapping
event-summary capture window) are in
[`dataset/overnight-healthcheck-samples.md`](dataset/overnight-healthcheck-samples.md).
CC BY 4.0, append-only.

**[`dataset/EQi12_codec_test_media_generation.csv`](dataset/EQi12_codec_test_media_generation.csv)**
is the generation-side provenance missing from the QSV matrix: five verbatim rows recording the
exact software encoder builds used to create the synthetic source clips (SVT-AV1 v4.1.0-259,
libx265, libvpx-vp9 v1.16.0-152, x264 r3108) plus the retained AV1-QSV-encode *unsupported*
probe. The AV1 row records the real `preset M12 is mapped to M11` warning so nobody quotes the
requested preset as the applied one. Field dictionary, citation, A/B/C boundary and eight traps
(including `Lsize` vs stream size vs final bitrate, `speed=` being relative to realtime, and the
5-minute QSV probe input being a different asset from the 10-second generated clip) are in
[`dataset/codec-test-media-generation.md`](dataset/codec-test-media-generation.md). CC BY 4.0, append-only.

**[`dataset/EQi12_lowoverhead_session_summary.csv`](dataset/EQi12_lowoverhead_session_summary.csv)**
is the session-level layer missing from the background-state samples: the verbatim CPU/RAM
average/min/max, the four Docker containers' `stats` lines before and after the 2026-07-13 sample
window, their health/uptime and published ports, and the run's own "not a clean-boot idle" caveat.
It is the same session as `EQi12_idle_background_samples.csv` seen at summary granularity — never
average the two together. Field dictionary, citation, A/B/C boundary and eight traps (including
"low overhead" meaning the observation method, not low power; the `7.638GiB` WSL2 VM ceiling; and
Jellyfin's 11-hour vs the others' 35-minute uptime at capture) are in
[`dataset/lowoverhead-session-summary.md`](dataset/lowoverhead-session-summary.md). CC BY 4.0, append-only.

**[`dataset/EQi12_storage_device_baseline.csv`](dataset/EQi12_storage_device_baseline.csv)**
is the device-identity and run-context layer behind the site's "512 GB SN540" and "one slow USB
port" statements: 30 verbatim rows from four previously-unreferenced logs — the internal SN540
pre-test (`Get-PhysicalDisk` + C: volume fields), two disk-inventory tables (`Get-Disk` and
`Get-PhysicalDisk`), the idle run's header/WinSAT status/CPU-RAM min-avg-max, and the four
post-sample container ports. It is provenance, not a benchmark. Field dictionary, citation, A/B/C
boundary and eight traps (including decimal-512 GB vs binary-476.94 GiB, physical vs volume `Size`,
WinSAT `NOT_RUN_NONADMIN`, and the loopback-vs-all-interfaces port scopes) are in
[`dataset/storage-device-baseline.md`](dataset/storage-device-baseline.md). CC BY 4.0, append-only.

**[`dataset/EQi12_jellyfin_hls_service_chain.csv`](dataset/EQi12_jellyfin_hls_service_chain.csv)**
is the serving-side layer missing from the encoder datasets: 30 verbatim fields from a real
Jellyfin 10.11.11 HLS request on 2026-07-11 — loopback-only `127.0.0.1:18096`, a 4K60→1080p
8 Mbps HLS TS profile, master playlist HTTP 200, four segments with the first at 823,628
bytes / 3.77 s, and a container snapshot of CPU 247.34% and 232.3 MiB / 7.638 GiB. The
`BANDWIDTH=8000000` playlist tag is a declared target, not measured throughput; 247.34% is
multicore, not one core; 7.638 GiB is the WSL2 VM ceiling, not the host's 16 GB. The source
explicitly states no `/dev/dri` was mapped, so no Quick Sync result may be claimed. Field
dictionary, citation, A/B/C boundary and eight traps are in
[`dataset/jellyfin-hls-service-chain.md`](dataset/jellyfin-hls-service-chain.md). CC BY 4.0, append-only.

**[`dataset/EQi12_usb_port2_4gib_run.csv`](dataset/EQi12_usb_port2_4gib_run.csv)**
is the 4 GiB provenance layer for the rear-left-2 USB-A connector: one verbatim row from
`storage/EQi12_USB_SSD_Port2_4GiB_Result.txt` with a 295.03 MiB/s write, a 1431.96 MiB/s
readback over 2.86 s, and matching full-file SHA256 on both ends (`41140A09...`). The
readback rate is a small-payload cached path, not sustained external-SSD throughput, and the
row is a different payload and hash from the 50 GiB `PORT50-R2` run — never average across
groups. Field dictionary, citation, A/B/C boundary and eight traps are in
[`dataset/usb-port2-4gib-run.md`](dataset/usb-port2-4gib-run.md). CC BY 4.0, append-only.

**[`dataset/EQi12_long_stability_docker_log_audit.csv`](dataset/EQi12_long_stability_docker_log_audit.csv)**
is the log-layer view of the ~12.57-hour Docker soak: 6,830 non-empty lines, exact HTTP probe
aggregates (6,684 × `GET / HTTP/1.1 200 896`, of which 6,525 are `Wget` probes from
127.0.0.1 and 159 PowerShell probes from 172.18.0.1), all four warning/suspicious-string
lines verbatim with physical line numbers, and eleven startup milestones. Three genuine
configuration warnings (PostgreSQL locales, `trust` auth, Redis no-auth/no-network-restriction)
sit beside an all-green watchdog transcript; `bf-error-rate` is a RedisBloom parameter, not an
error, and the nginx notice reports `Linux 6.18.33.2-microsoft-standard-WSL2`. Field dictionary,
citation, A/B/C boundary and eight traps are in
[`dataset/long-stability-docker-log-audit.md`](dataset/long-stability-docker-log-audit.md). CC BY 4.0, append-only.

**[`dataset/EQi12_docker_run_context_provenance.csv`](dataset/EQi12_docker_run_context_provenance.csv)**
is the provenance layer behind the Docker web-stack benchmark and Jellyfin runs: 22 verbatim rows
covering the pinned Jellyfin image digest (`sha256:aefb67e6…`), the 8-hour pre-benchmark container
baseline (images, health states and port scopes), the exact `-07:00` START/END timestamps, the
18-hour final soak container state, the two psql recovery responses, and four empty/initialization
run boundaries. Field dictionary, BibTeX, A/B/C boundary and eight traps (mutable tags vs digest,
`-07:00` offset, 8h vs 18h being different events, truncated `COMMAND`) are in
[`dataset/docker-run-context-provenance.md`](dataset/docker-run-context-provenance.md). CC BY 4.0, append-only.

**[`dataset/EQi12_jellyfin_native_config_snapshots.csv`](dataset/EQi12_jellyfin_native_config_snapshots.csv)**
is the configuration-provenance layer for native Windows Jellyfin 10.11.11 QSV enablement: 59
verbatim rows covering the exact before/after delta across 43 encoding keys (only
`HardwareAccelerationType` `none`→`qsv` and `HardwareDecodingCodecs` `["h264","vc1"]`→six codecs
changed), unchanged context such as `QsvDevice: ""` and the Linux-oriented `VaapiDevice`, library
and 4K60 test-item API fields, two loopback active sessions, and a clearly separated Docker
`/System/Info/Public` snapshot from a different server id. This is config and API provenance,
not a benchmark: enabled codecs are not decode results, and the two server ids must not be
merged. Field dictionary, BibTeX, A/B/C boundary and eight traps are in
[`dataset/jellyfin-native-config-snapshots.md`](dataset/jellyfin-native-config-snapshots.md). CC BY 4.0, append-only.

**[`dataset/EQi12_docker_inspect_container_config.csv`](dataset/EQi12_docker_inspect_container_config.csv)**
is the container runtime configuration layer behind the Docker web-stack benchmark and recovery drill: 202
verbatim rows covering three containers (`nginx:alpine`, `postgres:17-alpine`, `redis:8-alpine`) with pinned
image digests, port publishing scopes (only nginx 18080 published; 5432/6379 container-network-only),
health-check definitions and their last five log entries per container, Compose labels and environment
variables. One test-only password is deliberately redacted; this is config provenance, not a benchmark.
Field dictionary, BibTeX, A/B/C boundary and eight traps are in
[`dataset/docker-inspect-container-config.md`](dataset/docker-inspect-container-config.md). CC BY 4.0, append-only.

**[`dataset/EQi12_qsv_60s_ffmpeg_progress.csv`](dataset/EQi12_qsv_60s_ffmpeg_progress.csv)**
is the FFmpeg progress and output-metadata layer of the same 60-second QSV 4K60→1080p60
transcode: 43 verbatim rows covering `Start:`/`End:`, the finished file's ffprobe stream/format
fields, the `h264_mp4toannexb` bitstream-filter notice, 28 `frame=` progress tail lines
(`frame= 2782` → `3600`, `speed=1.01x`) and the muxing-overhead line. The tail is not the
whole run and the blank `ProcessExitCode` stays missing metadata, not zero. Field dictionary,
citation, A/B/C boundary and eight traps are in
[`dataset/qsv-60s-ffmpeg-progress.md`](dataset/qsv-60s-ffmpeg-progress.md). CC BY 4.0, append-only.

**[`dataset/EQi12_s3_wol_windows_event_log.csv`](dataset/EQi12_s3_wol_windows_event_log.csv)**
is the verbatim Windows event-log layer behind the five-cycle S3 Wake-on-LAN test: 21 event
blocks × 18 columns covering all `Kernel-Power` 42/107 sleep/resume pairs, six `Kernel-General`
hardware-clock `Time Delta` values (4389, 56525, 25444, 20449, 20356, 282430 ms) and the five
`Power-Troubleshooter` wake sources — four `Device -Realtek PCIe GbE Family Controller`, one
`Power Button` (cycle 5), with physical line pointers into the original export. It complements
the cycle-level `EQi12_wol_power_state_cycles.csv` rather than duplicating it. Field dictionary,
citation, A/B/C boundary and eight traps are in
[`dataset/s3-wol-windows-event-log.md`](dataset/s3-wol-windows-event-log.md). CC BY 4.0, append-only.

## Quick facts (with the raw logs to back them up)

- **~12 W idle at the wall** with nginx + PostgreSQL 17 + Redis 8 + Jellyfin all running (`power/`).
- **Two simultaneous 4K60→1080p60 QSV transcodes** run, but **four do not stay real-time** on this i3-1215U (`codec/QSV_*streams*`).
- **5/5 normal restarts, 5/5 shutdown-WOL, 3/3 AC-loss recovery** — the stack comes back on its own (`docker/`, `network/`).
- **One front USB-A path is dramatically slower** than the other ports for a 50 GiB copy (`storage/`).
- **Dual 1GbE** — both NICs are gigabit, no 2.5G on this model (`network/`).

## Reproduce / contribute

- Test scripts (`*.ps1`) are kept alongside their logs — run them on your own mini PC and open a PR with a comparison table.
- File naming keeps the original Chinese lab names (e.g. `EQi12_Power_EQi12_功耗测试记录_2026-07-13.txt`) so artifacts are traceable to the original test session.
- Corrections welcome: if a number here disagrees with your own measurement, open an issue with your setup details.

## License

Data and logs: [CC BY 4.0](LICENSE) — use freely with attribution (link to this repo or homelabtoolkit.com). Test scripts: MIT.
