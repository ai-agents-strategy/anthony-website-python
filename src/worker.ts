// The Worker entry for www.anthony.id: Astro's fetch handler (EmDash admin, API and the
// server-rendered pages), the Cron Trigger for scheduled publishing, and the classes EmDash
// binds to. Static files and prerendered pages are served by Workers Static Assets before
// this code runs; their headers come from public/_headers.
import handler, {
	createScheduledHandler,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from '@emdash-cms/cloudflare/worker';

export { EmDashRoom, EmDashRoomSite, PluginBridge };

type FetchArgs = Parameters<NonNullable<typeof handler.fetch>>;
type Env = FetchArgs[1] & { SETUP_KEY?: string };

const CANONICAL_HOST = 'www.anthony.id';

/** Same headers Caddy sent before the move. The EmDash admin is left as EmDash sends it. */
const SECURITY_HEADERS: Record<string, string> = {
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'DENY',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
};

/**
 * EmDash's first-run wizard lets whoever reaches it first create the admin. Until Anthony has
 * registered his passkey, the setup endpoints only answer a browser that opened
 * `/__setup?key=<SETUP_KEY>` (a Worker secret, never in the repo). Once an admin exists,
 * EmDash itself refuses these endpoints, so the gate no longer matters.
 */
const SETUP_COOKIE = 'anthony_setup';
const SETUP_PATHS = ['/_emdash/api/setup', '/_emdash/api/setup/', '/_emdash/api/setup/admin', '/_emdash/api/setup/admin/', '/_emdash/api/setup/admin-verify', '/_emdash/api/setup/admin-verify/'];

function cookie(request: Request, name: string) {
	const header = request.headers.get('Cookie') ?? '';
	for (const part of header.split(';')) {
		const [k, ...v] = part.trim().split('=');
		if (k === name) return v.join('=');
	}
	return undefined;
}

function setupGate(request: Request, env: Env): Response | undefined {
	const url = new URL(request.url);
	const key = env.SETUP_KEY;
	if (url.pathname === '/__setup') {
		if (!key || url.searchParams.get('key') !== key) return new Response('Not found', { status: 404 });
		return new Response(null, {
			status: 302,
			headers: {
				Location: '/_emdash/admin/setup',
				'Set-Cookie': `${SETUP_COOKIE}=${key}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=3600`,
			},
		});
	}
	if (key && request.method !== 'GET' && SETUP_PATHS.includes(url.pathname)) {
		const sent = cookie(request, SETUP_COOKIE) ?? request.headers.get('X-Setup-Key');
		if (sent !== key) return Response.json({ error: { code: 'FORBIDDEN', message: 'Setup is locked' } }, { status: 403 });
	}
	return undefined;
}

function withSecurityHeaders(request: Request, response: Response): Response {
	if (new URL(request.url).pathname.startsWith('/_emdash/') || response.status === 101) return response;
	const out = new Response(response.body, response);
	for (const [k, v] of Object.entries(SECURITY_HEADERS)) out.headers.set(k, v);
	return out;
}

export default {
	...handler,
	async fetch(request: FetchArgs[0], env: FetchArgs[1], ctx: FetchArgs[2]) {
		const req = request as unknown as Request;
		const url = new URL(req.url);
		// The bare domain redirects to www, as Caddy did.
		if (url.hostname === 'anthony.id') {
			url.hostname = CANONICAL_HOST;
			return Response.redirect(url.toString(), 301);
		}
		// EmDash serves its own /sitemap.xml and /sitemap-<collection>.xml, which list hidden
		// posts too. The site's sitemaps are /sitemap-index.xml (fixed pages + /sitemap-blog.xml),
		// so /sitemap.xml redirects there, as it did before, and the EmDash ones are not served.
		if (url.pathname === '/sitemap.xml') return Response.redirect(new URL('/sitemap-index.xml', url).toString(), 301);
		if (/^\/sitemap-(posts|projects)\.xml$/.test(url.pathname)) return new Response('Not found', { status: 404 });
		// Old post URLs (/writing/<slug>, renamed 2026-11-29). /writing itself is in _redirects.
		if (url.pathname.startsWith('/writing/') && url.pathname.length > '/writing/'.length) {
			url.pathname = `/blog/${url.pathname.slice('/writing/'.length)}`;
			return Response.redirect(url.toString(), 301);
		}
		const gated = setupGate(req, env as Env);
		if (gated) return gated;
		const response = await handler.fetch!(request, env, ctx);
		return withSecurityHeaders(req, response as unknown as Response) as unknown as Awaited<ReturnType<NonNullable<typeof handler.fetch>>>;
	},
	scheduled: createScheduledHandler(),
};
