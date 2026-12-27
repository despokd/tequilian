import { copyImage } from './link-images.js';

/** @typedef {{ title: string, description: string, image: string, siteName: string | null, hostname: string }} LinkMetadata */

/** Always set an image: without one, `svelte-link-preview` loads a placeholder from imgur.com */
const PLACEHOLDER = '/link-placeholder.svg';

/** One lookup per URL and build: the home page and /links share previews */
/** @type {Map<string, Promise<LinkMetadata>>} */
const cache = new Map();

/**
 * Link preview metadata in the shape `svelte-link-preview` renders, read from the
 * page's Open Graph / meta tags. Runs at build time (the pages are prerendered),
 * so visitors never request the linked sites. Images are copied into the site.
 * Falls back to the hostname and a placeholder image.
 * @param {typeof fetch} fetch
 * @param {string} url
 * @returns {Promise<LinkMetadata>}
 */
export function fetchLinkMetadata(fetch, url) {
	let metadata = cache.get(url);
	if (!metadata) {
		metadata = lookup(fetch, url);
		cache.set(url, metadata);
	}
	return metadata;
}

/**
 * @param {typeof fetch} fetch
 * @param {string} url
 * @returns {Promise<LinkMetadata>}
 */
async function lookup(fetch, url) {
	const hostname = new URL(url).hostname;
	const fallback = {
		title: hostname,
		description: '',
		image: PLACEHOLDER,
		siteName: null,
		hostname
	};

	try {
		const res = await fetch(url, {
			headers: { accept: 'text/html', 'user-agent': 'Mozilla/5.0 (compatible; link-preview)' },
			signal: AbortSignal.timeout(10_000)
		});
		if (!res.ok || !res.headers.get('content-type')?.includes('html')) return fallback;

		const html = (await res.text()).slice(0, 500_000);
		const meta = readMeta(html);
		const image = meta['og:image'] || meta['twitter:image'];

		return {
			title: meta['og:title'] || meta['twitter:title'] || readTitle(html) || hostname,
			description: meta['og:description'] || meta['twitter:description'] || meta.description || '',
			image: (image && (await copyImage(fetch, resolveUrl(image, res.url)))) || PLACEHOLDER,
			siteName: meta['og:site_name'] || null,
			hostname
		};
	} catch {
		return fallback;
	}
}

/**
 * A malformed image URL must not discard the rest of the metadata.
 * @param {string} url
 * @param {string} base
 */
function resolveUrl(url, base) {
	return URL.parse(url, base)?.href ?? '';
}

/** @param {string} html */
function readMeta(html) {
	/** @type {Record<string, string>} */
	const meta = {};
	for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
		const key = attr(tag, 'property') || attr(tag, 'name');
		const content = attr(tag, 'content');
		if (key && content && !(key.toLowerCase() in meta)) meta[key.toLowerCase()] = content;
	}
	return meta;
}

/**
 * @param {string} tag
 * @param {string} name
 */
function attr(tag, name) {
	const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
	return match ? decode((match[1] ?? match[2]).trim()) : undefined;
}

/** @param {string} html */
function readTitle(html) {
	const match = html.match(/<title[^>]*>([^<]*)<\/title>/i);
	return match ? decode(match[1].trim()) : undefined;
}

/** @param {string} text */
function decode(text) {
	return text
		.replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
		.replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&');
}

/**
 * @param {typeof fetch} fetch
 * @param {string[]} urls
 */
export async function fetchAllLinkMetadata(fetch, urls) {
	const metadata = await Promise.all(urls.map((url) => fetchLinkMetadata(fetch, url)));
	return Object.fromEntries(urls.map((url, i) => [url, metadata[i]]));
}
