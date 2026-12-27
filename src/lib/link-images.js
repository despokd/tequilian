import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const MAX_BYTES = 10_000_000;
const MAX_PIXELS = 50_000_000;
/** Cards are about 400px wide, doubled for high-density screens */
const MAX_SIZE = 800;

/** Gitignored. The dev server serves it, `vite.config.js` copies it into the build */
const DIRECTORY = 'static/link-previews';

/**
 * Copy a remote image into the site and return its local path, or null when it
 * cannot be used. The source is untrusted, so only freshly encoded WebP pixels are
 * published: SVGs are rasterized, and metadata and scripts are dropped.
 * @param {typeof fetch} fetch
 * @param {string} url
 * @returns {Promise<string | null>}
 */
export async function copyImage(fetch, url) {
	try {
		if (!/^https?:$/.test(new URL(url).protocol)) return null;

		const res = await fetch(url, {
			headers: { accept: 'image/*', 'user-agent': 'Mozilla/5.0 (compatible; link-preview)' },
			signal: AbortSignal.timeout(15_000)
		});
		if (!res.ok || !res.headers.get('content-type')?.toLowerCase().startsWith('image/')) {
			await res.body?.cancel();
			return null;
		}

		const image = await sharp(await readLimited(res), { limitInputPixels: MAX_PIXELS })
			.rotate()
			.resize({ width: MAX_SIZE, height: MAX_SIZE, fit: 'inside', withoutEnlargement: true })
			.webp({ quality: 80 })
			.toBuffer();

		const name = `${createHash('sha256').update(image).digest('hex').slice(0, 16)}.webp`;
		await mkdir(DIRECTORY, { recursive: true });
		await writeFile(`${DIRECTORY}/${name}`, image);
		return `/link-previews/${name}`;
	} catch {
		return null;
	}
}

/**
 * Read a body, giving up as soon as it exceeds the size limit.
 * @param {Response} res
 */
async function readLimited(res) {
	const chunks = [];
	let size = 0;
	for await (const chunk of res.body ?? []) {
		size += chunk.length;
		if (size > MAX_BYTES) throw new Error('image too large');
		chunks.push(chunk);
	}
	return Buffer.concat(chunks);
}
