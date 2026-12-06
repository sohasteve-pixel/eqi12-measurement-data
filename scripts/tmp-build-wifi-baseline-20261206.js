// tmp-build-wifi-baseline-20261206.js — build WiFi bidirectional raw dataset (v1.0)
// Source: network/EQi12_WiFi_TwoRounds_Bidirectional.log + EQi12_WiFi6近距离双向测速_有效结论.txt
// Two rounds; ROUND_1 excluded (Ethernet cable timing ambiguous), ROUND_2 valid pure WiFi.
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '..');
const SRC = path.join(REPO, 'network', 'EQi12_WiFi_TwoRounds_Bidirectional.log');
const OUT = path.join(REPO, 'dataset', 'EQi12_wifi_bidirectional_runs.csv');
const raw = fs.readFileSync(SRC, 'utf8').replace(/^\uFEFF/, '');

// common WLAN facts, parsed from the log's before/after blocks (identical across rounds)
const wlan = {
  signalBefore: '99', signalAfterRound1: '99', signalAfterRound2: '96',
  // ROUND 1 BEFORE rssi = -22; ROUND 2 BEFORE rssi = -23 (per log, do not conflate)
  rssiBeforeRound1: '-22', rssiBeforeRound2: '-23', rssiAfter: '-23',
  rx: '2402', tx: '2402', band: '5 GHz', channel: '44', radio: '802.11ax',
  nic: 'Intel(R) Wi-Fi 6 AX200 160MHz', ssid: '307', bssid: '14:20:04:1c:08:45'
};

function parseDirection(line, group, afterPct) {
  const m = line.match(/^(EQi12ToPeer|PeerToEQi12) Bytes=(\d+) Seconds=([\d.]+) Mbps=([\d.]+)$/);
  if (!m) throw new Error('no match: ' + line);
  return {
    test_group: group,
    direction: m[1],
    remote_ip: '192.168.5.8',
    payload_bytes: m[2],
    seconds: m[3],
    mbps: m[4],
    validity: group === 'ROUND_1_INVALIDATED' ? 'excluded' : 'included',
    exclusion_reason: group === 'ROUND_1_INVALIDATED'
      ? 'Ethernet cable insertion timing uncertain; cannot isolate WiFi path' : '',
    wlan_signal_before_pct: wlan.signalBefore,
    wlan_signal_after_pct: afterPct,
    rssi_before_dbm: group === 'ROUND_1_INVALIDATED' ? wlan.rssiBeforeRound1 : wlan.rssiBeforeRound2,
    rssi_after_dbm: wlan.rssiAfter,
    negotiated_rx_mbps: wlan.rx,
    negotiated_tx_mbps: wlan.tx,
    band: wlan.band,
    channel: wlan.channel,
    radio_type: wlan.radio,
    nic: wlan.nic,
    ssid: wlan.ssid,
    bssid: wlan.bssid,
    ethernet_state: group === 'ROUND_1_INVALIDATED' ? 'timing uncertain (see exclusion_reason)' : 'Disconnected (Ethernet + Ethernet 2)',
    raw_line: line,
    source_file: 'network/EQi12_WiFi_TwoRounds_Bidirectional.log'
  };
}

const lines = raw.split(/\r?\n/).map(s => s.trim());
const pick = (re) => { const l = lines.find(x => re.test(x)); if (!l) throw new Error('line not found: ' + re); return l; };
const rows = [
  parseDirection(pick(/^EQi12ToPeer Bytes=4294967296 Seconds=37\.26/), 'ROUND_1_INVALIDATED', wlan.signalAfterRound1),
  parseDirection(pick(/^PeerToEQi12 Bytes=4294967296 Seconds=36\.23/), 'ROUND_1_INVALIDATED', wlan.signalAfterRound1),
  parseDirection(pick(/^EQi12ToPeer Bytes=4294967296 Seconds=52\.99/), 'ROUND_2_VALID_PURE_WIFI', wlan.signalAfterRound2),
  parseDirection(pick(/^PeerToEQi12 Bytes=4294967296 Seconds=37\.66/), 'ROUND_2_VALID_PURE_WIFI', wlan.signalAfterRound2)
];

const headers = Object.keys(rows[0]);
const q = v => '"' + String(v).replace(/"/g, '""') + '"';
const csv = [headers.map(q).join(','), ...rows.map(r => headers.map(h => q(r[h])).join(','))].join('\r\n') + '\r\n';
fs.writeFileSync(OUT, csv, 'utf8');

// integrity check: all rows must have exactly headers.length quoted fields
const outLines = fs.readFileSync(OUT, 'utf8').trim().split(/\r?\n/);
outLines.forEach((l, i) => {
  const n = (l.match(/"/g) || []).length / 2;
  if (n !== headers.length) throw new Error(`row ${i}: ${n} fields, expected ${headers.length}`);
});
console.log('WROTE ' + OUT);
console.log(`rows=${rows.length} cols=${headers.length} (all rows verified)`);
rows.forEach(r => console.log(`  ${r.test_group} ${r.direction} ${r.mbps}Mbps ${r.validity}`));
