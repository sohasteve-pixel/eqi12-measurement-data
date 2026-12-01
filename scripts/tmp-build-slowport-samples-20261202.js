// Extract per-segment samples from the raw slow-port 3-round log, verbatim.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const raw = fs.readFileSync(path.join(root, 'storage', 'EQi12_USB_SlowPort_3Rounds_Raw.log'), 'utf8').replace(/^\uFEFF/, '');
const lines = raw.split(/\r?\n/);

const SOURCE_SHA = '25030DF25FBD998E590959F8A44832BDCE833E3C9E3746DAF5010435C3DACB12';
const DEVICE = 'EAGET SSD 1TB / D: / USB';
const PORT = 'rear-left USB-A slow-port candidate';
const SEG_MIB = 512;
const TOTAL_MIB = 4096;

const rows = [];
let round = null;
let phase = null;
for (const ln of lines) {
  let m = ln.match(/^ROUND (\d+) WRITE START/);
  if (m) { round = Number(m[1]); phase = 'write'; continue; }
  m = ln.match(/^ROUND (\d+) READBACK START/);
  if (m) { round = Number(m[1]); phase = 'read'; continue; }
  m = ln.match(/^Round (\d+) (WRITE|READ): (\d+)\/(\d+) MiB, ([\d.]+) MiB\/s/i);
  if (m && round !== null) {
    rows.push({
      round: round,
      phase: phase,
      // log line "Round 1 WRITE: 512/4096 MiB, 39.48 MiB/s"
      // => m[3]=cumulative MiB transferred so far, m[4]=total MiB, m[5]=speed at this segment
      cumulative_mib: Number(m[3]),
      total_mib: Number(m[4]),
      mibps: m[5],
      source_sha256: SOURCE_SHA
    });
  }
}

const header = ['round', 'phase', 'cumulative_mib', 'total_mib', 'mibps', 'source_sha256'];
const q = v => '"' + String(v).replace(/"/g, '""') + '"';
const out = [header.map(q).join(',')];
for (const r of rows) out.push(header.map(h => q(r[h])).join(','));

// verify column counts
const bad = out.map((l, i) => ({ i, n: l.split(',').length })).filter(x => x.n !== header.length);
if (bad.length) { console.error('COL MISMATCH', bad.slice(0, 5)); process.exit(1); }

const fp = path.join(root, 'dataset', 'EQi12_slowport_segment_samples.csv');
fs.writeFileSync(fp, out.join('\n') + '\n', 'utf8');
const writeN = rows.filter(r => r.phase === 'write').length;
const readN = rows.filter(r => r.phase === 'read').length;
console.log(`WROTE ${fp}`);
console.log(`rows=${rows.length} write=${writeN} read=${readN} cols=${header.length} device=${DEVICE} port=${PORT}`);
