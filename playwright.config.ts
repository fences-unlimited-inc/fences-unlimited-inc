import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
	testDir: './tests',
	/* Run tests in files in parallel */
	fullyParallel: true,
	/* Fail the build on CI if you accidentally left test.only in the source code. */
	forbidOnly: !!process.env.CI,
	/* Retry on CI only */
	retries: process.env.CI ? 2 : 0,
	/* Reporter to use. See https://playwright.dev/docs/test-reporters */
	reporter: 'html',
	/* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
	use: {
		/* Base URL to use in actions like `await page.goto('/')`. */
		baseURL: 'http://localhost:5173',

		/* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
		trace: 'retain-on-failure'
	},

	/* Configure projects for major browsers */
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] }
		},

		{
			name: 'firefox',
			use: { ...devices['Desktop Firefox'] }
		},

		{
			name: 'webkit',
			use: { ...devices['Desktop Safari'] }
		},

		{
			name: 'edge',
			use: { ...devices['Desktop Edge'] }
		},

		{
			name: 'iphone-plus',
			use: { ...devices['iPhone 15 Plus'] }
		},

		{
			name: 'iphone',
			use: { ...devices['iPhone 15'] }
		},

		{
			name: 'iphone-landscape',
			use: { ...devices['iPhone 15 landscape'] }
		},

		{
			name: 'ipad',
			use: { ...devices['iPad Pro 11'] }
		},

		{
			name: 'ipad-landscape',
			use: { ...devices['iPad Pro 11 landscape'] }
		},

		{
			name: 'android',
			use: { ...devices['Pixel 7'] }
		},
		{
			name: 'android-landscape',
			use: { ...devices['Pixel 7 landscape'] }
		}
	],

	/* Locally, test against the dev server. On CI the job has already built the site, so serve
	 * that build: pages load much faster than through dev's on-demand transforms, and it tests
	 * what actually ships. */
	webServer: {
		command: process.env.CI ? 'npm run preview -- --port 5173 --strictPort' : 'npm run dev',
		url: 'http://localhost:5173',
		reuseExistingServer: !process.env.CI,
		stdout: 'pipe',
		stderr: 'pipe'
	}
});
