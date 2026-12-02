import { test as base, expect } from '@playwright/test';

// Hosts the site sends analytics to. Requests to them are aborted in tests so
// E2E runs don't show up as real traffic in Google Analytics or Clarity.
const ANALYTICS_HOSTS =
	/^https:\/\/([a-z0-9-]+\.)*(googletagmanager\.com|google-analytics\.com|clarity\.ms)\//;

export const test = base.extend({
	context: async ({ context }, use) => {
		await context.route(ANALYTICS_HOSTS, (route) => route.abort());
		await use(context);
	}
});

export { expect };
