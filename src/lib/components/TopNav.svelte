<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { RouteId } from '$app/types';
	import { FACEBOOK_URL, PHONE_NUMBER, PHONE_NUMBER_HREF } from '#lib/constants.ts';
	import Icon from './Icon.svelte';

	const navLinks: { href: RouteId; label: string }[] = [
		{ href: '/', label: 'Home' },
		{ href: '/residential', label: 'Residential' },
		{ href: '/commercial', label: 'Commercial' },
		{ href: '/contact', label: 'Contact Us' }
	];

	// Keep in sync with the max-width of the mobile @media block below
	const MOBILE_QUERY = '(max-width: 860px)';

	let isMenuOpen = $state(false);
	let hamburger = $state<HTMLButtonElement>();

	function closeMenu() {
		isMenuOpen = false;
	}

	// Closes the menu after any navigation: a menu link, the logo, or back/forward.
	// The phone and Facebook links are not SvelteKit navigations, so they close it
	// themselves with onclick.
	afterNavigate(closeMenu);

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && isMenuOpen) {
			closeMenu();
			hamburger?.focus();
		}
	}

	// Close the menu if the window grows past the mobile layout while it is open,
	// otherwise the scroll lock below would stay on with no visible way to undo it
	$effect(() => {
		const query = window.matchMedia(MOBILE_QUERY);
		const onChange = () => {
			if (!query.matches) closeMenu();
		};
		query.addEventListener('change', onChange);
		return () => query.removeEventListener('change', onChange);
	});

	// Stop the page behind the open menu from scrolling
	$effect(() => {
		if (!isMenuOpen) return;
		const root = document.documentElement;
		const previous = root.style.overflow;
		root.style.overflow = 'hidden';
		return () => {
			root.style.overflow = previous;
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<nav class="main-top-nav" aria-label="Main navigation">
	<a
		class="mobile-call"
		href={PHONE_NUMBER_HREF}
		rel="external"
		aria-label="Call {PHONE_NUMBER}"
		data-gtag-event="phone_call"
		data-gtag-category="conversion"
	>
		<Icon name="phone" size={24} />
	</a>

	<a class="nav-logo" href={resolve('/')} tabindex="-1">
		<img src="/logo.svg" alt="Fences Unlimited Inc. logo" width="300" height="200" />
	</a>

	<button
		class="hamburger"
		bind:this={hamburger}
		class:open={isMenuOpen}
		onclick={() => (isMenuOpen = !isMenuOpen)}
		aria-label="Toggle navigation menu"
		aria-controls="main-navigation-links"
		aria-expanded={isMenuOpen}
	>
		<span class="bars" aria-hidden="true">
			<span></span>
			<span></span>
			<span></span>
		</span>
	</button>

	<!-- Taps outside the open menu land here, so they close it without also
	     activating whatever is underneath. Keyboard users close with Escape. -->
	<div class="backdrop" class:open={isMenuOpen} onclick={closeMenu} aria-hidden="true"></div>

	<!-- Each link fills the full height of the bar, so a click that lands a little
	     above, below or beside the visible label still follows the link -->
	<div class="nav-links" id="main-navigation-links" class:open={isMenuOpen}>
		{#each navLinks as link (link.href)}
			<a href={resolve(link.href)} aria-current={page.url.pathname === link.href}>
				<span class="label">{link.label}</span>
			</a>
		{/each}

		<a
			href={PHONE_NUMBER_HREF}
			rel="external"
			class="phone-cta"
			title="Call {PHONE_NUMBER}"
			onclick={closeMenu}
			data-gtag-event="phone_call"
			data-gtag-category="conversion"
		>
			<span class="label">
				<Icon name="phone" />
				<span class="collapsible-text">{PHONE_NUMBER}</span>
			</span>
		</a>

		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<a
			href={FACEBOOK_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="social-link"
			onclick={closeMenu}
			aria-label="Visit Fences Unlimited Inc. on Facebook"
			data-gtag-event="social_click"
			data-gtag-label="Facebook"
			data-gtag-category="engagement"
		>
			<span class="label">
				<img src="/2023_Facebook_icon.svg" alt="" width="24" height="24" />
				<span class="collapsible-text">Facebook</span>
			</span>
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->

		<a href={resolve('/contact')} class="quote-cta">
			<span class="label">Get a Free Quote</span>
		</a>
	</div>
</nav>

<style>
	.main-top-nav {
		--nav-height: 88px;

		position: sticky;
		top: 0;
		z-index: 1000;
		box-sizing: border-box;
		height: var(--nav-height);
		/* Keeps the content within 1200px on wide screens, with at least 1rem either side */
		padding: 0 max(1rem, (100% - 1200px) / 2);
		display: flex;
		align-items: center;
		background-color: var(--color-nav-background);
		box-shadow: 0 8px 8px -2px rgba(0, 0, 0, 0.2);
	}

	.nav-logo {
		display: flex;
		align-items: center;
		flex-shrink: 0;
		margin-right: 0.5rem;
	}

	.nav-logo img {
		width: 115px;
		height: auto;
	}

	.nav-links {
		display: flex;
		align-items: stretch;
		align-self: stretch;
		flex: 1;
	}

	/* The link itself is the full-height hit area; .label is the visible part */
	.nav-links a {
		display: flex;
		align-items: center;
		padding: 0 0.25rem;
		color: var(--color-text-dark);
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
	}

	.label {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 0.75rem;
		border-radius: 4px;
		transition: all 0.2s ease-in-out;
	}

	/* Animated underline under the text links */
	.nav-links a:not(.phone-cta, .social-link, .quote-cta) .label::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 50%;
		width: 0;
		height: 2px;
		background-color: var(--color-primary);
		transition: all 0.2s ease-in-out;
		transform: translateX(-50%);
	}

	/* Link text on the tan nav uses the darker maroon: the brand maroon is only 3.7:1 there.
	   The hover tint is light (not dark) so the text keeps >= 4.5:1. */
	.nav-links a:hover .label {
		background-color: rgba(255, 255, 255, 0.25);
		color: var(--color-primary-dark);
	}

	.nav-links a:hover .label::after,
	.nav-links a[aria-current='true'] .label::after {
		width: calc(100% - 1.5rem);
	}

	.nav-links a[aria-current='true'] {
		color: var(--color-primary-dark);
		font-weight: 600;
	}

	/* The phone number starts the right-hand group */
	.phone-cta {
		margin-left: auto;
	}

	.nav-links .phone-cta {
		font-weight: 600;
	}

	.nav-links .quote-cta .label {
		background-color: var(--color-primary);
		color: white;
		font-weight: 600;
	}

	.nav-links .quote-cta:hover .label {
		background-color: var(--color-primary-dark);
		color: white;
	}

	.nav-links .phone-cta:hover .label,
	.nav-links .social-link:hover .label,
	.nav-links .quote-cta:hover .label {
		transform: translateY(-2px);
	}

	.social-link img {
		display: block;
	}

	.mobile-call,
	.hamburger,
	.backdrop {
		display: none;
	}

	/* Tight desktop widths: the phone number and "Facebook" shrink to their icons.
	   Both links keep a full accessible name (aria-label / visually hidden text). */
	@media (max-width: 1150px) {
		.nav-links .collapsible-text {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		.nav-links .phone-cta .label {
			padding: 0.5rem;
		}
	}

	/* Leaves room for wider fallback fonts (e.g. DejaVu Sans on Linux), which
	   otherwise push "Get a Free Quote" off the right edge just above 860px */
	@media (max-width: 960px) {
		.nav-links a {
			padding: 0;
		}

		.label {
			padding: 0.5rem;
		}

		.nav-links a:hover .label::after,
		.nav-links a[aria-current='true'] .label::after {
			width: calc(100% - 1rem);
		}
	}

	/* Mobile: phone icon | logo | menu button, with the links in a full-width dropdown */
	@media (max-width: 860px) {
		.main-top-nav {
			--nav-height: 84px;

			display: grid;
			grid-template-columns: 1fr auto 1fr;
		}

		.nav-logo {
			margin: 0;
		}

		.mobile-call,
		.hamburger {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 48px;
			height: 48px;
			color: var(--color-text-dark);
		}

		.mobile-call {
			justify-self: start;
		}

		.hamburger {
			justify-self: end;
			padding: 0;
			background: transparent;
			border: none;
			cursor: pointer;
		}

		.bars {
			position: relative;
			width: 30px;
			height: 22px;
		}

		.bars span {
			position: absolute;
			left: 0;
			width: 100%;
			height: 3px;
			border-radius: 2px;
			background-color: var(--color-text-dark);
			transition: all 0.3s ease-in-out;
		}

		.bars span:nth-child(1) {
			top: 0;
		}

		.bars span:nth-child(2) {
			top: 9.5px;
		}

		.bars span:nth-child(3) {
			top: 19px;
		}

		.hamburger.open .bars span:nth-child(1) {
			transform: translateY(9.5px) rotate(45deg);
		}

		.hamburger.open .bars span:nth-child(2) {
			opacity: 0;
		}

		.hamburger.open .bars span:nth-child(3) {
			transform: translateY(-9.5px) rotate(-45deg);
		}

		.backdrop {
			display: block;
			position: fixed;
			inset: var(--nav-height) 0 0 0;
			background-color: rgba(0, 0, 0, 0.4);
			opacity: 0;
			visibility: hidden;
			transition:
				opacity 0.3s ease-in-out,
				visibility 0s linear 0.3s;
		}

		.backdrop.open {
			opacity: 1;
			visibility: visible;
			transition: opacity 0.3s ease-in-out;
		}

		.nav-links {
			position: fixed;
			top: var(--nav-height);
			left: 0;
			right: 0;
			box-sizing: border-box;
			max-height: calc(100vh - var(--nav-height));
			max-height: calc(100dvh - var(--nav-height));
			overflow-y: auto;
			overscroll-behavior: contain;
			flex-direction: column;
			padding: 0.5rem 1rem 1rem;
			background-color: var(--color-nav-background);
			box-shadow: 0 8px 8px -2px rgba(0, 0, 0, 0.2);
			clip-path: inset(0 0 100% 0);
			visibility: hidden;
			transition:
				clip-path 0.3s ease-in-out,
				visibility 0s linear 0.3s;
		}

		.nav-links.open {
			clip-path: inset(0 0 -20px 0);
			visibility: visible;
			transition: clip-path 0.3s ease-in-out;
		}

		/* Every item is one full-width row */
		.nav-links a,
		.nav-links .phone-cta {
			margin: 0;
			padding: 0;
		}

		.nav-links a + a {
			border-top: 1px solid rgba(0, 0, 0, 0.1);
		}

		.label {
			flex: 1;
			min-height: 48px;
			padding: 0.25rem 0.75rem;
			box-sizing: border-box;
		}

		.nav-links a:hover .label::after,
		.nav-links a[aria-current='true'] .label::after {
			width: 0;
		}

		.nav-links a[aria-current='true'] .label {
			box-shadow: inset 3px 0 0 var(--color-primary);
		}

		/* The phone number and "Facebook" are shown in full in the menu */
		.nav-links .collapsible-text {
			position: static;
			width: auto;
			height: auto;
			overflow: visible;
			clip-path: none;
		}

		.nav-links .phone-cta .label {
			padding: 0.25rem 0.75rem;
		}

		.nav-links .phone-cta:hover .label,
		.nav-links .social-link:hover .label,
		.nav-links .quote-cta:hover .label {
			transform: none;
		}

		.nav-links .quote-cta {
			border-top: none;
			margin-top: 0.5rem;
		}

		.nav-links .quote-cta .label {
			justify-content: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.label,
		.label::after,
		.bars span,
		.backdrop,
		.nav-links {
			transition: none !important;
		}
	}
</style>
