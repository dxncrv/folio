import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/**
 * GET /api/link-status?url=...
 * Server-side reachability check for an external link. Returns { ok, status }.
 */
export const GET: RequestHandler = async ({ url }) => {
	const target = url.searchParams.get('url') ?? '';
	let parsed: URL;
	try {
		parsed = new URL(target);
	} catch {
		return json({ ok: false, status: 0 }, { status: 400 });
	}
	if (!/^https?:$/.test(parsed.protocol)) {
		return json({ ok: false, status: 0 });
	}

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 5000);
	try {
		const res = await fetch(parsed.href, {
			method: 'GET',
			redirect: 'follow',
			signal: controller.signal,
			headers: { 'User-Agent': 'Mozilla/5.0 (folio link check)' }
		});
		clearTimeout(timer);
		return json({ ok: res.ok, status: res.status });
	} catch {
		clearTimeout(timer);
		return json({ ok: false, status: 0 });
	}
};