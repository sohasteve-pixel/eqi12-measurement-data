// Build citable WSL2 baseline configuration snapshot CSV from the verbatim raw export.
const fs = require('fs');
const path = require('path');
const SRC = 'wsl/EQi12_WSL_Ubuntu_Baseline.txt';
const raw = fs.readFileSync(path.join(__dirname, '..', SRC), 'utf8').replace(/^\uFEFF/, '');
const lines = raw.split(/\r?\n/);

// row: [section, subject, field, value_raw, note]
const rows = [];
function findLine(pred, from = 0) { for (let i = from; i < lines.length; i++) if (pred(lines[i])) return i; return -1; }
function sectionLine(tag) { return findLine(l => l.trim() === '=== ' + tag + ' ==='); }

// --- KERNEL / UNAME ---
const uname = lines[sectionLine('UNAME') + 1] || '';
rows.push(['KERNEL','kernel','uname_full',uname,'verbatim uname -a']);
// --- RELEASE ---
const relStart = sectionLine('RELEASE') + 1, cpuStart = sectionLine('CPU');
for (let i = relStart; i < cpuStart; i++) {
  const l = lines[i]; if (!l || !l.includes('=')) continue;
  const eq = l.indexOf('=');
  rows.push(['RELEASE','os_release',l.slice(0,eq).trim(),l.slice(eq+1).trim(),'verbatim /etc/os-release key']);
}
// --- CPU fields (skip the giant Flags line into its own row) ---
const cpuStartL = cpuStart + 1, memStart = sectionLine('MEMORY');
for (let i = cpuStartL; i < memStart; i++) {
  const l = lines[i]; if (!l || !l.includes(':')) continue;
  const ci = l.indexOf(':');
  const f = l.slice(0,ci).trim(), v = l.slice(ci+1).trim();
  if (!f || !v) continue;
  const note = f === 'Flags' ? 'full CPU flag string, verbatim, do not tokenize for comparisons'
    : f === 'Vulnerability Gather data sampling' || f.startsWith('Vulnerability ') ? 'CPU vulnerability mitigation status, verbatim'
    : 'verbatim lscpu field';
  rows.push(['CPU','lscpu',f,v,note]);
}
// --- MEMORY --- each physical row (Mem:, Swap:) has a leading label token before its columns
const memStartL = memStart + 1, diskStart = sectionLine('DISK');
const memHeader = (lines[memStartL]||'').trim().split(/\s+/);
for (let i = memStartL+1; i < diskStart; i++) {
  const l = lines[i]; if (!l.trim()) continue;
  const cols = l.trim().split(/\s+/);
  const label = cols[0];
  memHeader.forEach((c,idx) => rows.push(['MEMORY',label,c,(cols[idx+1]||''),'verbatim free -h column; human-readable units (Gi/Mi)']));
}
// --- DISK / mounts --- parse from Use% column outward so paths with spaces stay intact
const diskStartL = diskStart + 1, netStart = sectionLine('NETWORK');
const diskFields = ['Filesystem','Type','Size','Used','Avail','Use%'];
for (let i = diskStartL+1; i < netStart; i++) {
  const l = lines[i]; if (!l.trim()) continue;
  const cols = l.trim().split(/\s+/);
  const useIdx = cols.findIndex(c => /^\d+%$/.test(c));
  if (useIdx < 5) continue;
  const vals = {
    Filesystem: cols.slice(0, useIdx-4).join(' '),
    Type: cols[useIdx-4], Size: cols[useIdx-3], Used: cols[useIdx-2],
    Avail: cols[useIdx-1], 'Use%': cols[useIdx]
  };
  const mount = cols.slice(useIdx+1).join(' ');
  diskFields.forEach(f => rows.push(['DISK',mount,f,vals[f],'verbatim df -h column; mount point in subject']));
}
// --- NETWORK interfaces ---
const netStartL = netStart + 1, gpuStart = sectionLine('GPU BRIDGE');
for (let i = netStartL; i < gpuStart; i++) {
  const l = lines[i]; if (!l.trim()) continue;
  const cols = l.trim().split(/\s+/);
  rows.push(['NETWORK',cols[0]||'', 'ifname_state_addrs', l.trim(), 'verbatim ip -br addr line']);
}
// --- GPU BRIDGE ---
const gpuStartL = gpuStart + 1;
for (let i = gpuStartL; i < lines.length; i++) {
  const l = lines[i]; if (!l.trim()) continue;
  if (l.startsWith('=== ')) break;
  rows.push(['GPU_BRIDGE','/dev/dxg','device_node',l.trim(),'verbatim ls -l of WSL GPU device node']);
}
// --- DOCKER SOCKET ---
const ds = findLine(l => l.trim() === '=== DOCKER SOCKET ===');
if (ds >= 0 && lines[ds+1]) rows.push(['DOCKER','docker.sock','presence',lines[ds+1].trim(),'verbatim presence check']);

const header = ['section','subject','field','value_raw','note','source_file'];
const q = s => '"' + String(s).replace(/"/g,'""') + '"';
const out = [header.map(q).join(',')];
rows.forEach(r => out.push([...r, SRC].map(q).join(',')));
// verify column counts
const bad = out.map((l,i)=>({i,n:(l.match(/","/g)||[]).length+1})).filter(x=>x.n!==header.length);
if (bad.length) { console.error('COLUMN MISMATCH', bad.slice(0,5)); process.exit(1); }
const fp = path.join(__dirname,'..','dataset','EQi12_wsl2_ubuntu_baseline_snapshot.csv');
fs.writeFileSync(fp, '\uFEFF' + out.join('\n') + '\n');
const counts = {};
rows.forEach(r => counts[r[0]] = (counts[r[0]]||0)+1);
console.log('WROTE', fp, 'rows='+rows.length, 'cols='+header.length, JSON.stringify(counts));
