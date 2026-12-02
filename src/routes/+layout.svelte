<script lang="ts">
	import TopNav from '#lib/components/TopNav.svelte';
	import Footer from '#lib/components/Footer.svelte';

	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import { HOST } from '#lib/constants.ts';
	const base = `https://${HOST}`;
	let { children } = $props();

	function buildBreadcrumb(pathname: string) {
		const segments = pathname
			.replace(/^\/|\/$/g, '')
			.split('/')
			.filter(Boolean);
		const items = [
			{
				'@type': 'ListItem',
				position: 1,
				name: 'Home',
				item: base + '/'
			}
		];

		let accumulated = '';
		for (let i = 0; i < segments.length; i++) {
			accumulated += '/' + segments[i];
			items.push({
				'@type': 'ListItem',
				position: i + 2,
				name: segments[i].replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
				item: base + accumulated
			});
		}

		return {
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: items
		};
	}

	const seo = $derived({
		// Error pages must not claim a canonical URL (they are noindex)
		canonical: page.error ? null : `${base}${page.url.pathname}`,
		// A single-item breadcrumb (home page) adds nothing, so only emit it on sub-pages
		breadcrumbLD:
			page.error || page.url.pathname === '/'
				? null
				: JSON.stringify(buildBreadcrumb(page.url.pathname), null, 2)
	});

	function sendPageView(url: URL) {
		if (typeof window === 'undefined') return;
		const g = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
		if (!g) return;
		g('event', 'page_view', {
			page_location: url.toString(),
			page_path: url.pathname + url.search,
			page_title: document.title
		});
	}

	onMount(() => {
		// initial page view after hydration to ensure SPA navigations are comparable
		try {
			sendPageView(new URL(location.href));
		} catch {
			// ignore
		}

		afterNavigate((nav) => {
			// The initial load ('enter') is already sent above
			if (nav.type === 'enter') return;
			if (nav.shallow && nav.type === 'goto') return;

			try {
				const u = nav.to?.url ?? new URL(location.href);
				sendPageView(u);
			} catch {
				// ignore
			}
		});

		const clickHandler = (e: MouseEvent) => {
			const target = e.target as HTMLElement | null;
			if (!target) return;
			const el =
				(target.closest('[data-gtag-event],button,a[role="button"]') as HTMLElement) || null;
			if (!el) return;

			// If a custom data-gtag-event is provided, respect it. Otherwise, only track real buttons.
			const custom = el.dataset.gtagEvent;
			if (!custom && el.tagName.toLowerCase() !== 'button' && el.getAttribute('role') !== 'button')
				return;

			const g = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
			if (!g) return;

			const eventName = custom || 'button_click';
			const label =
				el.dataset.gtagLabel ||
				el.getAttribute('aria-label') ||
				(el as HTMLElement).innerText?.trim() ||
				'';
			const category = el.dataset.gtagCategory || 'ui_interaction';
			let extra: Record<string, unknown> = {};
			const raw = el.getAttribute('data-gtag-params');
			if (raw) {
				try {
					extra = JSON.parse(raw);
				} catch {
					// ignore
				}
			}

			g('event', eventName, {
				event_category: category,
				event_label: label,
				element_id: el.id || '',
				element_classes: (el as HTMLElement).className || '',
				page_path: location.pathname + location.search,
				...extra
			});
		};

		document.addEventListener('click', clickHandler, { capture: true });

		return () => {
			document.removeEventListener('click', clickHandler, { capture: true });
		};
	});
</script>

<svelte:head>
	{#if seo.canonical}
		<link rel="canonical" href={seo.canonical} />
		<meta property="og:url" content={seo.canonical} />
	{/if}
	{#if seo.breadcrumbLD}
		<!-- eslint-disable-next-line svelte/no-at-html-tags no-useless-escape -->
		{@html `<script type="application/ld+json">${seo.breadcrumbLD}<\/script>`}
	{/if}
</svelte:head>

<TopNav />

{@render children()}

<Footer />
