// tmp-build-usbc-port-verification-20261212.js
// Build EQi12_usbc_port_verification.csv — verbatim transcription of two UNUSED source files:
//   storage/EQi12_USB-C供电输出_KM003C结果_2026-07-12.txt (power output, no-load)
//   storage/EQi12_USB-C_SSD_4GiB_Result.txt (data path via C-to-A adapter) + conclusion + front USB-A control
// test_group partitions POWER_OUTPUT / DATA_THROUGHPUT — NOT cross-comparable, never average across groups.
const fs = require('fs');
const path = require('path');

const cols = [
  'row_id', 'test_group', 'source_file', 'date_local', 'metric', 'value', 'unit', 'note'
];
const rows = [];
const add = (test_group, source_file, date_local, metric, value, unit, note) => {
  rows.push({ row_id: 'USBC-' + String(rows.length + 1).padStart(3, '0'), test_group, source_file, date_local, metric, value, unit, note });
};

// ---- GROUP POWER_OUTPUT (KM003C, no-load) ----
const POW = 'storage/EQi12_USB-C供电输出_KM003C结果_2026-07-12.txt';
const PDATE = '2026-07-12';
add('POWER_OUTPUT', POW, PDATE, 'Voltage', '5.043712', 'V', 'verbatim; KM003C reads USB-C port, output no-load');
add('POWER_OUTPUT', POW, PDATE, 'Current', '0.039384', 'A', 'verbatim; port supplying the meter (direction: EQi12 -> meter)');
add('POWER_OUTPUT', POW, PDATE, 'Power', '0.198641', 'W', 'verbatim; no-load, not max output');
add('POWER_OUTPUT', POW, PDATE, 'ProtocolShown', 'DCP', '-', 'verbatim meter protocol display; NO protocol诱骗 performed');
add('POWER_OUTPUT', POW, PDATE, 'Connection', 'KM003C built-in USB-C plug -> EQi12 USB-C port; no-load; no charger; no protocol spoofing', '-', 'verbatim setup description translated to English');
add('POWER_OUTPUT', POW, PDATE, 'Boundary', 'no-load cannot prove max current, max power, fixed PD profile, or PD input capability', '-', 'verbatim boundary from source');

// ---- GROUP DATA_THROUGHPUT (C-to-A adapter path vs front USB-A control) ----
const DAT = 'storage/EQi12_USB-C_SSD_4GiB_Result.txt';
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'ReadHash_Bytes', '4294967296', 'bytes', 'combination A: EQi12 USB-C -> C-to-A adapter -> SSD USB-A cable; 4GiB read');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'ReadHash_Seconds', '7.6', 's', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'ReadHash_MiBs', '539.1', 'MiB/s', 'verbatim 539.10 in conclusion file; 539.1 in raw');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'DiskSHA256', 'B997C0A1C338FB5B2732245C751CE619D82148EDC523BEE9B931A52AB9993D82', 'hex', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'ExpectedSHA256', 'B997C0A1C338FB5B2732245C751CE619D82148EDC523BEE9B931A52AB9993D82', 'hex', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'SHA256Match', 'True', 'bool', 'verbatim; integrity only, not speed');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:49:34.1901915-07:00', 'CableLabel', '3A (data rating not specified)', '-', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:51:52.9848552-07:00', 'Write4GiB_Bytes', '4294967296', 'bytes', 'combination A 4GiB sustained write');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:51:52.9848552-07:00', 'Write4GiB_Seconds', '104.41', 's', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:51:52.9848552-07:00', 'Write4GiB_MiBs', '39.23', 'MiB/s', 'verbatim; abnormal one-way write via adapter');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:57:55.9750497-07:00', 'Write1GiB_Bytes', '1073741824', 'bytes', 'combination A 1GiB retest after idle');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:57:55.9750497-07:00', 'Write1GiB_CallsSeconds', '25.817', 's', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:57:55.9750497-07:00', 'Write1GiB_CallsMiBs', '39.66', 'MiB/s', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:57:55.9750497-07:00', 'Write1GiB_DurableFlushSeconds', '0.118', 's', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:57:55.9750497-07:00', 'Write1GiB_TotalSeconds', '25.935', 's', 'verbatim');
add('DATA_THROUGHPUT', DAT, '2026-07-12T05:57:55.9750497-07:00', 'Write1GiB_TotalMiBs', '39.48', 'MiB/s', 'verbatim, conclusion file rounds to 39.48');
// front USB-A 1GiB control (combination B) — different source file but same test family
const CTRL = 'storage/EQi12_USB-C_vs_FrontUSB-A_1GiB_Control.txt';
add('DATA_THROUGHPUT', CTRL, '2026-07-12T06:01:26.2002648-07:00', 'FrontUSB-A_1GiB_WriteCallsSeconds', '3.426', 's', 'combination B: front USB-A -> SSD USB-A cable, 1GiB control');
add('DATA_THROUGHPUT', CTRL, '2026-07-12T06:01:26.2002648-07:00', 'FrontUSB-A_1GiB_WriteCallsMiBs', '298.91', 'MiB/s', 'verbatim');
add('DATA_THROUGHPUT', CTRL, '2026-07-12T06:01:26.2002648-07:00', 'FrontUSB-A_1GiB_DurableFlushSeconds', '0.118', 's', 'verbatim');
add('DATA_THROUGHPUT', CTRL, '2026-07-12T06:01:26.2002648-07:00', 'FrontUSB-A_1GiB_TotalSeconds', '3.544', 's', 'verbatim');
add('DATA_THROUGHPUT', CTRL, '2026-07-12T06:01:26.2002648-07:00', 'FrontUSB-A_1GiB_TotalMiBs', '288.97', 'MiB/s', 'verbatim');

// RFC4180 quoting: wrap every field, double internal quotes.
const esc = s => '"' + String(s).replace(/"/g, '""') + '"';
const lines = [cols.map(esc).join(',')];
for (const r of rows) lines.push(cols.map(c => esc(r[c])).join(','));

// verify column count using an RFC4180-aware parser (not naive quote counting)
function parseLine(line) {
  const out = []; let cur = ''; let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQ) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += c; }
    else { if (c === '"') inQ = true; else if (c === ',') { out.push(cur); cur = ''; } else cur += c; }
  }
  out.push(cur); return out;
}
let bad = 0;
for (const l of lines) { const n = parseLine(l).length; if (n !== cols.length) { bad++; console.error('COL MISMATCH n=' + n + ' line=' + l.slice(0, 80)); } }
if (bad) { console.error('FAILED: ' + bad + ' rows bad column count'); process.exit(1); }

const outPath = path.join(__dirname, '..', 'dataset', 'EQi12_usbc_port_verification.csv');
fs.writeFileSync(outPath, lines.join('\r\n') + '\r\n');
console.log('WROTE ' + outPath + ' rows=' + rows.length + ' cols=' + cols.length + ' all=' + lines.length + ' rows verified ' + cols.length + ' columns');
