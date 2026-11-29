// Required by `i18n.routing: 'manual'`. It does nothing: the /id/blog/ pages are plain
// routes in src/pages, and Astro must not add locale redirects. EmDash registers
// its own middleware through the integration.
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((_context, next) => next());
