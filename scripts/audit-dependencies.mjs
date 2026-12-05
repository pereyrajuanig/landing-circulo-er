import { spawnSync } from 'node:child_process';

const windows = process.platform === 'win32';
const args = ['audit', '--audit-level=high', '--json'];
const audit = spawnSync(windows ? ['npm', ...args].join(' ') : 'npm', windows ? [] : args, {
  encoding: 'utf8',
  maxBuffer: 4 * 1024 * 1024,
  shell: windows,
});

if (audit.error) throw audit.error;
if (audit.status !== 0 && audit.status !== 1) {
  throw new Error(audit.stderr || 'npm audit no devolvió un resultado válido.');
}

const report = JSON.parse(audit.stdout);
if (report.auditReportVersion !== 2 || report.error || !report.vulnerabilities) {
  throw new Error('npm audit no completó la consulta al registro.');
}

const advisories = Object.values(report.vulnerabilities).flatMap(({ via }) =>
  via.filter((entry) => typeof entry !== 'string'),
);
const fatal = advisories.filter(({ severity }) => severity === 'high' || severity === 'critical');
for (const { severity, name, title, url } of advisories) {
  console.log(`${severity}: ${name} · ${title} · ${url}`);
}
if (fatal.length || audit.status !== 0) process.exitCode = 1;
