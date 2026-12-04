import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

const DIALOG = 'dialog[data-example-dialog]';
const HAMBURGER = 'button[aria-label="Toggle navigation menu"]';

function escapeRegExp(text: string) {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// A tap before hydration is lost, so retry until the dialog opens
async function openPhoto(page: Page, caption: string) {
	// The card's name is the photo's alt text followed by the caption
	const card = page.getByRole('button', { name: new RegExp(`${escapeRegExp(caption)}$`) });
	await card.scrollIntoViewIfNeeded();
	await expect(async () => {
		if (!(await page.locator(DIALOG).isVisible())) {
			await card.click();
		}
		await expect(page.locator(DIALOG)).toBeVisible({ timeout: 500 });
	}).toPass();
	return page.locator(DIALOG);
}

async function expectInViewport(page: Page, selector: ReturnType<Page['locator']>) {
	const box = await selector.boundingBox();
	const viewport = page.viewportSize();
	expect(box).not.toBeNull();
	expect(viewport).not.toBeNull();
	expect(box!.y).toBeGreaterThanOrEqual(0);
	expect(box!.x).toBeGreaterThanOrEqual(0);
	expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height + 1);
	expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width + 1);
}

test.describe('example photos', () => {
	test('tapping a photo shows it larger with ways to get in touch', async ({ page }) => {
		await page.goto('/residential');
		const dialog = await openPhoto(page, 'Privacy Fencing');

		await expect(dialog.getByRole('heading', { name: 'Privacy Fencing' })).toBeVisible();
		await expect(dialog.locator('img')).toBeVisible();

		// Both actions and the close button fit on screen without scrolling, on every device
		const ask = dialog.getByRole('button', { name: 'Ask Us About This' });
		const call = dialog.getByRole('button', { name: /Call/ });
		const close = dialog.getByRole('button', { name: 'Close photo' });
		for (const el of [ask, call, close]) {
			await expect(el).toBeVisible();
			await expectInViewport(page, el);
		}
		await expect(call).toHaveAttribute('href', 'tel:+16152999979');
	});

	test('close button closes the photo', async ({ page }) => {
		await page.goto('/residential');
		const dialog = await openPhoto(page, 'Wood Fencing');
		await dialog.getByRole('button', { name: 'Close photo' }).click();
		await expect(dialog).toBeHidden();
		await expect(page).toHaveURL('/residential');
	});

	test('back button closes the photo without leaving the page', async ({ page }) => {
		await page.goto('/');
		await page.goto('/residential');
		const dialog = await openPhoto(page, 'Pool Enclosures');
		await page.goBack();
		await expect(dialog).toBeHidden();
		await expect(page).toHaveURL('/residential');
	});

	test('a photo closed by the browser itself can be opened again', async ({ page }) => {
		await page.goto('/residential');
		const dialog = await openPhoto(page, 'Wood Fencing');
		// What Chrome does on Android back without user activation: close, no cancel event
		await page.locator(DIALOG).evaluate((el: HTMLDialogElement) => el.close());
		await expect(dialog).toBeHidden();
		await expect(page).toHaveURL('/residential');

		await page.getByRole('button', { name: /Wood Fencing$/ }).click();
		await expect(dialog).toBeVisible();
	});

	test('escape closes the photo', async ({ page }) => {
		await page.goto('/commercial');
		const dialog = await openPhoto(page, 'Bollards');
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
		await expect(page).toHaveURL('/commercial');
	});

	test('asking about a photo opens the contact form ready to go', async ({ page }) => {
		await page.goto('/commercial');
		const dialog = await openPhoto(page, 'Playgrounds');
		await dialog.getByRole('button', { name: 'Ask Us About This' }).click();

		await expect(page).toHaveURL('/contact?topic=Playgrounds');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			"Let's Talk About Playgrounds"
		);
		await expect(page.getByLabel('Additional Comments or Questions')).toHaveValue(
			"I'd like to learn more about Playgrounds."
		);
		await expect(page.locator('input[name="subject"]')).toHaveValue(
			'Website question: Playgrounds'
		);
		await expect(page.locator('input[name="topic"]')).toHaveValue('Playgrounds');
	});
});

test.describe('contact page topic', () => {
	test('a topic in the link loads the topic version of the page', async ({ page }) => {
		await page.goto('/contact?topic=Chain%20Link%20Fencing');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			"Let's Talk About Chain Link Fencing"
		);
	});

	test('a topic that is not an example photo is ignored', async ({ page }) => {
		// Start from a real topic so the heading proves the page has hydrated, then follow
		// an in-app link to the bad topic. The generic heading can only come back if the
		// client code looked at the bad topic and rejected it.
		await page.goto('/contact?topic=Playgrounds');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			"Let's Talk About Playgrounds"
		);
		await page.evaluate(() => {
			const link = document.createElement('a');
			link.href = '/contact?topic=We%20are%20closed';
			document.body.append(link);
			link.click();
		});
		await expect(page).toHaveURL('/contact?topic=We%20are%20closed');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			'Contact Us for a Free Fence Estimate'
		);
		await expect(page.getByLabel('Additional Comments or Questions')).toHaveValue('');
		await expect(page.locator('input[name="subject"]')).toHaveValue('Website form lead');
		await expect(page.locator('input[name="topic"]')).toHaveCount(0);
	});

	test('the nav Contact Us link clears the topic', async ({ page }) => {
		await page.goto('/contact?topic=Wood%20Fencing');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			"Let's Talk About Wood Fencing"
		);

		// Phones show the links behind the menu button
		const hamburger = page.locator(HAMBURGER);
		if (await hamburger.isVisible()) {
			await hamburger.click();
			await expect(hamburger).toHaveAttribute('aria-expanded', 'true');
		}
		await page
			.getByRole('navigation', { name: 'Main navigation' })
			.getByRole('link', { name: 'Contact Us' })
			.click();

		await expect(page).toHaveURL('/contact');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			'Contact Us for a Free Fence Estimate'
		);
		await expect(page.getByLabel('Additional Comments or Questions')).toHaveValue('');
		await expect(page.locator('input[name="subject"]')).toHaveValue('Website form lead');
		await expect(page.locator('input[name="topic"]')).toHaveCount(0);
	});

	test('text the visitor typed survives a topic change', async ({ page }) => {
		await page.goto('/contact?topic=Wood%20Fencing');
		const comments = page.getByLabel('Additional Comments or Questions');
		await expect(comments).toHaveValue("I'd like to learn more about Wood Fencing.");
		await comments.fill('Need about 200 feet along the back.');

		await page.evaluate(() => {
			const link = document.createElement('a');
			link.href = '/contact';
			document.body.append(link);
			link.click();
		});

		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			'Contact Us for a Free Fence Estimate'
		);
		await expect(comments).toHaveValue('Need about 200 feet along the back.');
	});
});
