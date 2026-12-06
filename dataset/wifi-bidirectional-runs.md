# EQi12 Wi-Fi 6 bidirectional throughput runs — field dictionary & caveats

**Dataset:** [`EQi12_wifi_bidirectional_runs.csv`](EQi12_wifi_bidirectional_runs.csv)
**Source artifact:** `network/EQi12_WiFi_TwoRounds_Bidirectional.log` plus
`network/EQi12_WiFi6近距离双向测速_有效结论.txt` (2026-07-12 lab session).
**License:** CC BY 4.0, append-only. **Device:** Beelink EQi12 (Intel i3-1215U, 16 GB),
Wi-Fi 6 AX200 160 MHz, 5 GHz / channel 44 / 802.11ax, linked to `192.168.5.8` (wired to router).

## What this is

Four rows: two directions × two rounds of a 4 GiB in-memory TCP transfer over pure Wi-Fi.
Both Ethernet interfaces were confirmed `Disconnected` in the valid round. The dataset is
small on purpose — the value is that the **faster round is retained but excluded**, with its
raw lines and the exact reason, so a third party can see why the slower numbers are the ones
that count.

| test_group | direction | Mbps | validity |
|---|---|---|---|
| ROUND_1_INVALIDATED | EQi12 → peer | 879.35 | excluded |
| ROUND_1_INVALIDATED | peer → EQi12 | 904.32 | excluded |
| ROUND_2_VALID_PURE_WIFI | EQi12 → peer | 618.37 | included |
| ROUND_2_VALID_PURE_WIFI | peer → EQi12 | 870.18 | included |

## Field dictionary (23 columns)

| Field | Meaning |
|---|---|
| `test_group` | `ROUND_1_INVALIDATED` or `ROUND_2_VALID_PURE_WIFI`. Never average across groups. |
| `direction` | `EQi12ToPeer` (uplink from the mini PC) or `PeerToEQi12` (downlink). |
| `remote_ip` | Peer address, `192.168.5.8`, wired to the router. |
| `payload_bytes` | 4294967296 = 4 GiB, both directions, both rounds. |
| `seconds` | Wall time verbatim from the log (`37.26` / `36.23` / `52.99` / `37.66`). |
| `mbps` | Megabits per second as logged; not recomputed. |
| `validity` | `included` / `excluded`. Filter on this before quoting any throughput. |
| `exclusion_reason` | Why round 1 is out: Ethernet cable insertion timing uncertain. |
| `wlan_signal_before_pct` / `wlan_signal_after_pct` | Windows-reported signal before/after the pair. Round 1: 99/99. Round 2: 99/96. |
| `rssi_before_dbm` / `rssi_after_dbm` | Round 1: −22 → −23. Round 2: −23 → −23. **Do not conflate the two rounds' before values.** |
| `negotiated_rx_mbps` / `negotiated_tx_mbps` | Link rate, 2402 / 2402 Mbps. This is the PHY rate, not throughput. |
| `band`, `channel`, `radio_type` | 5 GHz, 44, 802.11ax. |
| `nic` | `Intel(R) Wi-Fi 6 AX200 160MHz`. |
| `ssid`, `bssid` | `307` / `14:20:04:1c:08:45`. Router environment, not a property of the mini PC. |
| `ethernet_state` | Round 2 explicitly `Disconnected` for both Ethernet and Ethernet 2; round 1 marked uncertain. |
| `raw_line` | Exact source line the numbers were parsed from. |
| `source_file` | Relative path to the untouched log. |

## Citation

> sohasteve-pixel/eqi12-measurement-data — *EQi12 Wi-Fi 6 bidirectional throughput runs*
> (dataset v1.0, 2026-12-06). CC BY 4.0.
> https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_wifi_bidirectional_runs.csv

## A / B / C honesty boundary

- **A class (directly measured, quotable as a number):** the two round-2 throughputs
  (618.37 / 870.18 Mbps), byte counts, wall times, link rate, band/channel, RSSI/signal
  transitions — all transcribed from the instrumented log on this exact unit.
- **B class (component-level, not an application result):** the AX200 link rate of 2402 Mbps
  is the negotiated PHY rate. It is **not** achievable TCP throughput and must never be
  presented as "Wi-Fi speed".
- **C class (not measured):** no wall-plug power draw during this test, no throughput through
  a wall / at distance, no multi-client contention, no 6 GHz or 2.4 GHz band results.
  None of these get a number on this page.

## Known traps in the raw artifact

1. **The faster round is the invalid one.** 879.35 / 904.32 Mbps looks better but the Ethernet
   cable was inserted at an ambiguous time, so the path under test may not have been pure Wi-Fi.
   It is retained with `validity=excluded`, not deleted and not averaged in.
2. **2402 Mbps is a link rate, not a transfer rate.** The valid TCP transfer reached
   618.37 Mbps up / 870.18 Mbps down — roughly a quarter to a third of the PHY rate. Bluetooth,
   AP backhaul and TCP overheads all contribute; this dataset does not decompose them.
3. **Round 1 and round 2 have different `rssi_before_dbm` values** (−22 vs −23). A single
   "before" value copied across both rounds would be a transcription error.
4. **Signal after round 2 dropped to 96%** from 99% while RSSI stayed at −23 dBm. Windows'
   percentage and the dBm reading are not a linear match; quote the field you actually need.
5. **Asymmetric directions are real, not a rerun artifact.** Downlink (870.18) exceeded uplink
   (618.37) by ~41% in the valid round. Do not symmetrise them into one "average Wi-Fi speed".
6. **The SSID, BSSID and peer address describe the 2026-07-12 lab environment**, not a portable
   performance claim. Another router/channel will produce different numbers.
7. **4 GiB in-memory TCP is a synthetic payload.** It exercises the radio link, not a NAS copy
   of small files, and says nothing about latency or jitter.
8. **The near-only scope is deliberate.** The session explicitly declined through-wall testing
   because results would be dominated by the building and router rather than the mini PC.
