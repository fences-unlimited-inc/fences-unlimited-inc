import { test, expect } from '@playwright/test';

// Test that runs on all browsers
test('homepage has correct title', async ({ page }) => {
	await page.goto('/');

	// Expect the title to contain the company name
	await expect(page).toHaveTitle(/Fences Unlimited/);
});

test.describe('current page has current nav', () => {
	[
		{ href: '/', text: 'Home' },
		{ href: '/residential', text: 'Residential' },
		{ href: '/commercial', text: 'Commercial' },
		{ href: '/contact', text: 'Contact Us' }
	].forEach(async ({ href, text }) => {
		test(`${text} page`, async ({ page }) => {
			await page.goto('/');

			const hamburgerButton = page.locator('button[aria-label="Toggle navigation menu"]');
			if (await hamburgerButton.isVisible()) {
				// A click before hydration is lost, so retry until the menu reports it is open
				await expect(async () => {
					if ((await hamburgerButton.getAttribute('aria-expanded')) !== 'true') {
						await hamburgerButton.click();
					}
					await expect(hamburgerButton).toHaveAttribute('aria-expanded', 'true', { timeout: 500 });
				}).toPass();
			}

			let navMenu = page.locator('nav[aria-label="Main navigation"]');
			await expect(navMenu).toBeVisible();
			await navMenu.locator(`a:has-text("${text}")`).click();
			await expect(page).toHaveURL(href);
			navMenu = page.locator('nav[aria-label="Main navigation"]');
			const currentNav = navMenu.locator('a[aria-current="true"]');
			await expect(currentNav).toHaveAttribute('href', href);
		});
	});
});

// Test with different screen sizes
test.describe('nav', () => {
	test('navigation menu collapses on mobile', async ({ page }) => {
		// Set viewport to mobile size
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/');

		// Check for a mobile menu button or collapsed menu
		// This will depend on your actual implementation
		const mobileMenuButton = page.locator('nav button[aria-controls="main-navigation-links"]');
		await expect(mobileMenuButton).toBeVisible();
	});
});
