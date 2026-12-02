import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [kind, input, output] = process.argv.slice(2);
const release = JSON.parse(readFileSync(input, 'utf8'));
if (!/^\d+\.\d+\.\d+$/.test(release.version)
	|| !Array.isArray(release.items) || !release.items.length
	|| release.items.some((item) => typeof item !== 'string' || !item.trim())) {
	throw new Error('Release requires a version and non-empty changes.');
}
const body = kind === 'notes'
	? [`Release ${release.version}`, ...release.items.map((item) => '-' + item)].join('\n')
	: JSON.stringify({ version: release.version, changes: release.items.length }, null, 2);

mkdirSync(output.slice(0, output.lastIndexOf('/')), { recursive: true });
writeFileSync(output, body + '\n');
