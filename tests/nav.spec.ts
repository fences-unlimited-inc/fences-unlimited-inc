import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

const HAMBURGER = 'button[aria-label="Toggle navigation menu"]';
const NAV = 'nav[aria-label="Main navigation"]';

// A click before hydration is lost, so retry until the menu reports it is open
async function openMenu(page: Page) {
	const hamburgerButton = page.locator(HAMBURGER);
	await expect(async () => {
		if ((await hamburgerButton.getAttribute('aria-expanded')) !== 'true') {
			await hamburgerButton.click();
		}
		await expect(hamburgerButton).toHaveAttribute('aria-expanded', 'true', { timeout: 500 });
	}).toPass();
}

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

			const hamburgerButton = page.locator(HAMBURGER);
			const usesMenu = await hamburgerButton.isVisible();
			if (usesMenu) {
				await openMenu(page);
			}

			let navMenu = page.locator(NAV);
			await expect(navMenu).toBeVisible();
			await navMenu.locator(`a:has-text("${text}")`).click();
			await expect(page).toHaveURL(href);
			navMenu = page.locator(NAV);
			const currentNav = navMenu.locator('a[aria-current="true"]');
			await expect(currentNav).toHaveAttribute('href', href);

			if (usesMenu) {
				// Navigating closes the menu
				await expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');
			}
		});
	});
});

test.describe('nav', () => {
	test('navigation menu collapses on mobile', async ({ page }) => {
		// Set viewport to mobile size
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/');

		const mobileMenuButton = page.locator('nav button[aria-controls="main-navigation-links"]');
		await expect(mobileMenuButton).toBeVisible();
	});

	// Covers the full desktop layout, the icon-only phone/Facebook layout, and the menu
	for (const width of [320, 375, 768, 861, 900, 1024, 1440]) {
		test(`nav fits without scrolling sideways at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 800 });
			await page.goto('/');
			// Measure the menu items while they are showing
			if (await page.locator(HAMBURGER).isVisible()) {
				await openMenu(page);
			}

			const overflowing = await page.locator(NAV).evaluate((nav: HTMLElement) =>
				[nav, ...nav.querySelectorAll<HTMLElement>('a, button')]
					// The closed menu is hidden with visibility, which offsetParent does not catch
					.filter((el) => el === nav || el.checkVisibility({ visibilityProperty: true }))
					.filter((el) => {
						const r = el.getBoundingClientRect();
						return r.left < 0 || r.right > window.innerWidth;
					})
					.map((el) => el.textContent?.trim() || el.className)
			);
			expect(overflowing).toEqual([]);
		});
	}

	test('desktop: a click just above a link label still follows the link', async ({ page }) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto('/');

		const contact = page.locator(NAV).getByRole('link', { name: 'Contact Us' });
		const label = await contact.locator('.label').boundingBox();
		const nav = await page.locator(NAV).boundingBox();
		if (!label || !nav) throw new Error('nav not laid out');

		// Near the top edge of the bar, well above the visible label
		await page.mouse.click(label.x + label.width / 2, nav.y + 4);
		await expect(page).toHaveURL('/contact');
	});

	test('desktop: Facebook link is visible', async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 800 });
		await page.goto('/');

		await expect(
			page.locator(NAV).getByRole('link', { name: 'Visit Fences Unlimited Inc. on Facebook' })
		).toBeVisible();
	});

	test.describe('mobile menu', () => {
		test.beforeEach(async ({ page }) => {
			await page.setViewportSize({ width: 375, height: 667 });
			await page.goto('/');
		});

		test('menu button and call button are large enough to tap', async ({ page }) => {
			for (const target of [
				page.locator(HAMBURGER),
				page.locator(NAV).getByRole('link', { name: /^Call / })
			]) {
				const box = await target.boundingBox();
				expect(box?.width).toBeGreaterThanOrEqual(44);
				expect(box?.height).toBeGreaterThanOrEqual(44);
			}
		});

		test('menu lists every item, including Facebook', async ({ page }) => {
			await openMenu(page);
			const menu = page.locator('#main-navigation-links');
			for (const name of [
				'Home',
				'Residential',
				'Commercial',
				'Contact Us',
				'(615) 299-9979',
				'Visit Fences Unlimited Inc. on Facebook',
				'Get a Free Quote'
			]) {
				await expect(menu.getByRole('link', { name })).toBeVisible();
			}
		});

		test('Escape closes the menu and returns focus to the menu button', async ({ page }) => {
			await openMenu(page);
			await page.keyboard.press('Escape');

			const hamburgerButton = page.locator(HAMBURGER);
			await expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');
			await expect(hamburgerButton).toBeFocused();
		});

		test('tapping outside the menu closes it without clicking the page', async ({ page }) => {
			await openMenu(page);
			// Bottom of the screen, below the menu: the backdrop must be what receives the tap
			const tapped = await page.evaluate(() => document.elementFromPoint(187, 640)?.className);
			expect(tapped).toContain('backdrop');
			await page.mouse.click(187, 640);

			await expect(page.locator(HAMBURGER)).toHaveAttribute('aria-expanded', 'false');
			await expect(page).toHaveURL('/');
		});

		for (const name of ['(615) 299-9979', 'Visit Fences Unlimited Inc. on Facebook']) {
			test(`tapping "${name}" closes the menu`, async ({ page }) => {
				// Keep the browser from dialing or opening a tab; the menu's own click handler still runs
				await page.evaluate(() =>
					window.addEventListener('click', (event) => event.preventDefault(), { capture: true })
				);
				await openMenu(page);
				await page.locator('#main-navigation-links').getByRole('link', { name }).click();

				await expect(page.locator(HAMBURGER)).toHaveAttribute('aria-expanded', 'false');
				await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
			});
		}

		test('page does not scroll behind the open menu', async ({ page }) => {
			await openMenu(page);
			await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');

			await page.keyboard.press('Escape');
			await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
		});
	});
});
