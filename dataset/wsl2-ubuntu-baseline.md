# EQi12 WSL2 Ubuntu Baseline Snapshot — citable dataset

Row-per-field transcription of one baseline capture inside Ubuntu 26.04 LTS on WSL2 running
on the tested Beelink EQi12: kernel string, `/etc/os-release`, full `lscpu` output (including
the complete CPU flag string and per-vulnerability mitigation states), `free -h` memory and
swap, every `df -h` mount with its size/usage, the two network interfaces, the WSL GPU device
node, and Docker socket presence. Values are copied verbatim from
`wsl/EQi12_WSL_Ubuntu_Baseline.txt`; nothing is averaged, normalised or reconstructed.
A `section` partition key keeps different capture blocks in one file without inviting a
third party to join or compare across them by accident.

- **File:** `dataset/EQi12_wsl2_ubuntu_baseline_snapshot.csv` (UTF-8, comma-separated, all fields quoted)
- **Version:** 1.0 — 2026-12-05
- **Rows:** 212 observations, 6 columns
  (`KERNEL` 1 / `RELEASE` 13 / `CPU` 44 / `MEMORY` 12 / `DISK` 138 /
   `NETWORK` 2 / `GPU_BRIDGE` 1 / `DOCKER` 1)
- **Source:** `wsl/EQi12_WSL_Ubuntu_Baseline.txt` (single capture, verbatim)
- **License:** [CC BY 4.0](../LICENSE) — use, chart, reanalyse, with attribution
- **Canonical URL:** https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_wsl2_ubuntu_baseline_snapshot.csv

## Why this file exists

WSL2 is one of the most common ways to run a Linux home-server stack on Windows, yet most
"what does WSL actually see" write-ups quote a single number. This capture is useful because
it shows the whole environment at once, verbatim: the guest reports **8 logical CPUs** on an
i3-1215U, **7.6 GiB total RAM** inside WSL while the host machine physically has 16 GB, a
root filesystem mounted from a **1007 G** ext4 device exposed as `/dev/sdf`, a private NAT
address **172.26.180.20/20** on `eth0`, and a working **`/dev/dxg`** GPU bridge device.
Keeping every field — including the awkward ones — lets a reader verify claims about WSL
resource visibility instead of trusting a summary.

## How to cite

> Steve (HomeLab Toolkit), *Beelink EQi12 WSL2 Ubuntu Baseline Configuration Snapshot*, v1.0, 2026.
> Dataset: `eqi12-measurement-data/dataset/EQi12_wsl2_ubuntu_baseline_snapshot.csv`.
> CC BY 4.0. https://github.com/sohasteve-pixel/eqi12-measurement-data

```bibtex
@misc{eqi12_wsl2_baseline_2026,
  author       = {{HomeLab Toolkit}},
  title        = {Beelink EQi12 WSL2 Ubuntu 26.04 Baseline Configuration Snapshot (v1.0)},
  year         = {2026},
  howpublished = {\url{https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_wsl2_ubuntu_baseline_snapshot.csv}},
  note         = {CC BY 4.0. 212 verbatim field observations of kernel, CPU flags, memory, mounts, network and GPU bridge from one WSL2 baseline capture on a Beelink EQi12.}
}
```

## Field dictionary

| Column | Meaning |
|---|---|
| `section` | Partition key: `KERNEL` / `RELEASE` / `CPU` / `MEMORY` / `DISK` / `NETWORK` / `GPU_BRIDGE` / `DOCKER`. **Do not join or compare across sections** — they are different commands and different objects. |
| `subject` | Within-section object the row describes: `lscpu`, `Mem:`, `Swap:`, a mount point, an interface name, `/dev/dxg`, etc. |
| `field` | Field name as it appeared in the raw output (`Model name`, `total`, `Filesystem`, `Use%`, `uname_full`, ...). |
| `value_raw` | Verbatim value as a string. **Do not sort numerically without casting** (e.g. `1007G` vs `954G`, `0B`). Empty means the raw output had no value in that column. |
| `note` | Scope/interpretation note attached to the observation; not a measurement. |
| `source_file` | Raw capture file, verbatim path. |

## Evidence boundary (A / B / C)

| Class | Meaning | May appear here? |
|---|---|---|
| **A** | Directly observed on the tested Beelink EQi12, with raw data | Yes — every value is verbatim from the capture |
| **B** | A component benchmark used for capacity reasoning, not an end-to-end result | No |
| **C** | Not measured | No — no value at all is stated for unmeasured things |

Scope limits for reuse:

- One capture, one guest (Ubuntu 26.04 LTS on WSL2), one machine: Beelink EQi12
  (i3-1215U, 16 GB DDR4-3200, WD PC SN540 512 GB NVMe, 2x Realtek GbE, Intel AX200).
  `lscpu`, `free` and `df` describe the **WSL2 guest**, not the Windows host.
- This is a **configuration snapshot**, not a benchmark. It states what the guest reported
  at one moment; it measures no throughput, latency, power or stability.
- The full CPU `Flags` string is kept as one verbatim field for traceability. Do not read
  individual flags as enabled application features.
- Per-vulnerability `Vulnerability ...` lines are the guest kernel's own reported mitigation
  states on that date. They are not an independent security audit and will go stale as the
  kernel and microcode change.
- Kernel version `6.18.33.2-microsoft-standard-WSL2` and Ubuntu `26.04 LTS` are point-in-time
  facts. Do not present them as current for any other date or machine.

## Known traps in the raw artifact

1. **Guest RAM is not host RAM.** `Mem: total 7.6Gi` is what WSL2 saw; the physical machine
   has 16 GB. Do not quote 7.6 GiB as the EQi12's installed memory — the host specification is
   documented separately on the hardware review page.
2. **`used` is not `available`.** For this capture `used=931Mi` but `available=6.7Gi`; the
   latter accounts for reclaimable cache. Quoting `used` as "memory consumed by workloads"
   overstates pressure.
3. **The root disk is a forwarded host filesystem, not a 1 TB guest SSD.** The `/` mount reports
   `Size 1007G` on `/dev/sdf`, backed by the 9p-mounted Windows `C:\` drive. It is not a
   separate physical disk and its performance is bound by the Windows host filesystem.
4. **Several mounts are WSL/Docker internal overlays and tmpfs**, e.g. `/usr/lib/modules/*`,
   `/mnt/wsl/docker-desktop/*`, `/init`, `/run/*`. Counting them as user storage inflates the
   apparent disk inventory.
5. **`10.255.255.254/32` on `lo` is a WSL2 loopback alias**, not a second network interface.
   The only NAT interface is `eth0` at `172.26.180.20/20`; its address is DHCP-assigned and
   will differ on other runs.
6. **Swap rows after `used` are blank** because the raw `free -h` Swap line has no values in
   the `shared`, `buff/cache` or `available` columns. Blank is correct; inventing zeros is not.
7. **`Swap: used 0B` means no swap was in use at capture time**, not that swap is disabled —
   `Swap: total 2.0Gi` shows it is configured.
8. **"Docker socket: present" is a presence check, not a health test.** It says `/var/run/docker.sock`
   was seen; it does not prove the daemon responded or that any container was running.
9. **The `Flags` line is a single 2000+ character field.** Wrapping it across rows or splitting
   on spaces destroys verbatim traceability; it is kept intact in one `value_raw` cell.
