import { test, expect } from '@playwright/test';

const ORIGIN = 'https://www.fencesunlimitedinc.com';
const PAGES = ['/', '/residential', '/commercial', '/contact'];

test.describe('SEO basics', () => {
	// Head/markup checks are browser-independent; run them once.
	test.beforeEach(() => {
		test.skip(test.info().project.name !== 'chromium', 'SEO checks only need one browser');
	});

	for (const path of PAGES) {
		test(`${path} has required SEO markup`, async ({ page }) => {
			await page.goto(path);

			await expect(page).toHaveTitle(/\| Fences Unlimited Inc\.$/);

			const description = await page.locator('meta[name="description"]').getAttribute('content');
			expect(description?.length ?? 0).toBeGreaterThan(50);
			// Google truncates descriptions at roughly 155–160 characters
			expect(description!.length).toBeLessThanOrEqual(160);

			await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
			await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);

			await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
				'href',
				`${ORIGIN}${path}`
			);
			await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);

			await expect(page.locator('h1')).toHaveCount(1);

			for (const img of await page
				.locator('main img, .residential-section img, .commercial-section img')
				.all()) {
				expect(await img.getAttribute('alt')).toBeTruthy();
			}

			const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
			expect(jsonLd.length).toBeGreaterThan(0);
			for (const block of jsonLd) {
				expect(() => JSON.parse(block)).not.toThrow();
			}

			await expect(page.locator('footer')).toContainText('Joelton, TN 37080');
		});
	}

	test('unknown page is noindex with no canonical', async ({ page }) => {
		const response = await page.goto('/this-page-does-not-exist');
		expect(response?.status()).toBe(404);
		await expect(page).toHaveTitle('Page Not Found | Fences Unlimited Inc.');
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
		await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
		await expect(page.locator('h1')).toHaveCount(1);
	});
});
