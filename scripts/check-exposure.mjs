// 빌드 결과에 문의 메일 주소가 그대로 들어가거나 보안 정책이 빠진 페이지가 없는지 확인한다.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const distRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
/** 방침에 연락처를 적어야 하는 외부 업체. */
const allowedEmails = new Set(['dpo@unity3d.com', 'unity-iap-contact@unity3d.com']);
const emailPattern = /[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi;
const policyPattern = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/;

const files = (await readdir(distRoot, { recursive: true, withFileTypes: true }))
	.filter((entry) => entry.isFile() && /\.(?:html|js|css|xml|txt|json|svg|webmanifest)$/.test(entry.name))
	.map((entry) => path.join(entry.parentPath, entry.name));
const failures = [];
const policies = new Map();

for (const file of files) {
	const text = await readFile(file, 'utf8');
	const name = path.relative(distRoot, file).replaceAll('\\', '/');
	for (const [email] of text.matchAll(emailPattern)) {
		if (!allowedEmails.has(email.toLowerCase())) failures.push(`${name}: plain email address`);
	}
	if (!name.endsWith('.html') || /^google[\da-f]+\.html$/.test(name)) continue;

	const policy = text.match(policyPattern)?.[1].replaceAll('&#39;', "'");
	if (!policy) failures.push(`${name}: missing Content-Security-Policy`);
	else policies.set(policy, name);
	if (/<style|\sstyle=|\son[a-z]+=|<script(?![^>]*(?:\ssrc=|application\/ld\+json))/i.test(text)) {
		failures.push(`${name}: inline style or script`);
	}
}
if (policies.size > 1) failures.push(`different policies: ${[...policies.values()].join(', ')}`);

if (failures.length > 0) {
	console.error(`Exposure check failed (${failures.length}):`);
	for (const failure of new Set(failures)) console.error(`- ${failure}`);
	process.exitCode = 1;
} else {
	console.log(`Exposure check passed: ${files.length} files, no plain contact address, one security policy.`);
}
