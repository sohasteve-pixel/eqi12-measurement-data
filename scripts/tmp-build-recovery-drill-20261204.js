// Build EQi12_container_recovery_drill.csv from the 2026-07-13 recovery/backup raw exports.
// Row-per-observation, verbatim values, partition key = record_type.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const D = f => fs.readFileSync(path.join(root, 'docker', f), 'utf8').replace(/^\uFEFF/, '');

const H = ['record_type', 'source_file', 'source_row', 'subject', 'metric', 'value_raw', 'note'];
const rows = [];
const add = (record_type, source_file, subject, metric, value_raw, note) => {
  rows.push({ record_type, source_file, source_row: rows.filter(r => r.source_file === source_file).length + 1,
    subject, metric, value_raw, note: note || '' });
};

// 1) Container restart / persistence — verbatim from Recovery_04_RECOVERY_RESULTS.csv
const restart = D('EQi12_Recovery_04_RECOVERY_RESULTS.csv').split(/\r?\n/).filter(Boolean).slice(1);
for (const ln of restart) {
  const m = ln.match(/^"([^"]+)","([^"]+)","([^"]+)","([^"]+)"$/);
  if (!m) throw new Error('restart row mismatch: ' + ln);
  add('RESTART_PERSISTENCE', 'EQi12_Recovery_04_RECOVERY_RESULTS.csv', m[1],
      'Ready', m[2], 'ready flag as exported');
  add('RESTART_PERSISTENCE', 'EQi12_Recovery_04_RECOVERY_RESULTS.csv', m[1],
      'RecoverySeconds', m[3], 'seconds to ready after individual container restart');
  add('RESTART_PERSISTENCE', 'EQi12_Recovery_04_RECOVERY_RESULTS.csv', m[1],
      'Persistence', m[4], 'verbatim persistence field; nginx is text, not a boolean');
}

// 2) Backup/restore raw export — verbatim from Recovery_05_BACKUP_RESTORE_RESULT.txt
for (const ln of D('EQi12_Recovery_05_BACKUP_RESTORE_RESULT.txt').split(/\r?\n/)) {
  const m = ln.match(/^(\w+)\s*:\s*(\S+)\s*$/);
  if (m) add('BACKUP_RAW', 'EQi12_Recovery_05_BACKUP_RESTORE_RESULT.txt', m[1], 'value', m[2],
    'first-pass export; RedisRestoreMatch=False is the invalid newline-polluted attempt');
}

// 3) Corrected conclusion — verbatim facts only from 08/09 text files, no invented numbers
add('BACKUP_CORRECTED', 'EQi12_Recovery_09_COMPACT_SUMMARY.txt', 'PostgreSQL', 'pg_dump_and_restore', 'PASS',
    'marker matched; temp restore database used');
add('BACKUP_CORRECTED', 'EQi12_Recovery_09_COMPACT_SUMMARY.txt', 'Redis', 'binary_safe_DUMP_RESTORE', 'PASS',
    'RESTORE returned OK; marker matched True after removing the extra pipeline byte');
add('BACKUP_CORRECTED', 'EQi12_Recovery_09_COMPACT_SUMMARY.txt', 'nginx', 'configuration_export', 'PASS', 'verbatim');
add('BACKUP_CORRECTED', 'EQi12_Recovery_08_CORRECTED_CONCLUSION.txt', 'Redis', 'first_attempt', 'INVALID',
    'text pipeline appended one newline byte to binary payload; test-harness error, not data loss');

// 4) Final state / cleanup — verbatim from 06 and 07
const fin = D('EQi12_Recovery_06_FINAL_RESULT.txt').split(/\r?\n/);
for (const ln of fin) {
  let m = ln.match(/^Cleanup (.+?):\s*(\d+)\s*$/);
  if (m) { add('FINAL_CLEANUP', 'EQi12_Recovery_06_FINAL_RESULT.txt', m[1], 'count', m[2], 'post-test cleanup verification'); continue; }
  m = ln.match(/^NAME=(\S+) STATUS=(\S+) HEALTH=(\S+) RESTARTS=(\d+)/);
  if (m) { add('FINAL_CONTAINER', 'EQi12_Recovery_06_FINAL_RESULT.txt', m[1], 'STATUS', m[2], 'state at final-result capture');
           add('FINAL_CONTAINER', 'EQi12_Recovery_06_FINAL_RESULT.txt', m[1], 'HEALTH', m[3], 'starting at this capture; see FINAL_HEALTH later');
           add('FINAL_CONTAINER', 'EQi12_Recovery_06_FINAL_RESULT.txt', m[1], 'RESTARTS', m[4], 'verbatim'); }
}
for (const ln of D('EQi12_Recovery_07_FINAL_HEALTH.txt').split(/\r?\n/)) {
  const m = ln.match(/^(\S+)\|(\S+)\s*$/);
  if (m) add('FINAL_HEALTH', 'EQi12_Recovery_07_FINAL_HEALTH.txt', m[1], 'HEALTH', m[2], 'later capture: all healthy');
}
for (const ln of D('EQi12_Recovery_01_BASELINE.txt').split(/\r?\n/)) {
  const m = ln.match(/^NAME=(\S+) STATUS=(\S+) HEALTH=(\S+) RESTARTS=(\d+) POLICY=(\S+)/);
  if (!m) continue;
  add('BASELINE', 'EQi12_Recovery_01_BASELINE.txt', m[1], 'STATUS', m[2], 'before drill');
  add('BASELINE', 'EQi12_Recovery_01_BASELINE.txt', m[1], 'HEALTH', m[3], 'before drill');
  add('BASELINE', 'EQi12_Recovery_01_BASELINE.txt', m[1], 'RESTARTS', m[4], 'before drill');
  add('BASELINE', 'EQi12_Recovery_01_BASELINE.txt', m[1], 'POLICY', m[5], 'before drill');
}
for (const ln of D('EQi12_Recovery_00_TIMELINE.txt').split(/\r?\n/)) {
  const m = ln.match(/^(START|END)\s+(\S+?)(?:\s+marker=(\S+))?\s*$/);
  if (!m) continue;
  add('TIMELINE', 'EQi12_Recovery_00_TIMELINE.txt', m[1], 'timestamp', m[2], 'UTC-07:00 offset verbatim');
  if (m[3]) add('TIMELINE', 'EQi12_Recovery_00_TIMELINE.txt', m[1], 'marker', m[3], 'session marker');
}

const q = v => '"' + String(v).replace(/"/g, '""') + '"';
const out = [H.map(q).join(',')];
for (const r of rows) {
  const vals = H.map(h => r[h]);
  if (vals.length !== H.length) throw new Error('column count mismatch');
  out.push(vals.map(q).join(','));
}
// verify every row has exactly 7 quoted fields
out.slice(1).forEach((ln, i) => {
  const n = (ln.match(/"/g) || []).length / 2;
  if (n !== H.length) throw new Error('quoted-field check failed row ' + (i + 1) + ': ' + n);
});
const fp = path.join(root, 'dataset', 'EQi12_container_recovery_drill.csv');
fs.writeFileSync(fp, out.join('\n') + '\n');
console.log('WROTE ' + fp + ' rows=' + rows.length + ' cols=' + H.length);
const counts = {};
for (const r of rows) counts[r.record_type] = (counts[r.record_type] || 0) + 1;
console.log('partitions=' + JSON.stringify(counts));
