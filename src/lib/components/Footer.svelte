<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RouteId } from '$app/types';
	import {
		EMAIL,
		FACEBOOK_URL,
		PHONE_NUMBER,
		PHONE_NUMBER_HREF,
		SERVICE_AREAS
	} from '#lib/constants.ts';

	const links: { href: RouteId; label: string }[] = [
		{ href: '/', label: 'Home' },
		{ href: '/residential', label: 'Residential Fencing' },
		{ href: '/commercial', label: 'Commercial Fencing' },
		{ href: '/contact', label: 'Free Estimate' }
	];
</script>

<footer class="site-footer">
	<div class="footer-grid">
		<section>
			<h2>Fences Unlimited Inc.</h2>
			<p>Residential and commercial fence contractor serving Middle Tennessee since 1983.</p>
			<address>
				P.O. Box 233<br />
				Joelton, TN 37080<br />
				<a
					href={PHONE_NUMBER_HREF}
					rel="external"
					data-gtag-event="phone_call"
					data-gtag-category="conversion">{PHONE_NUMBER}</a
				><br />
				<a href="mailto:{EMAIL}" data-gtag-event="email_click" data-gtag-category="conversion"
					>{EMAIL}</a
				>
			</address>
			<p>Monday–Friday, 9am–5pm</p>
		</section>

		<section>
			<h2>Service Areas</h2>
			<ul class="areas">
				{#each SERVICE_AREAS as area (area)}
					<li>{area}, TN</li>
				{/each}
			</ul>
		</section>

		<nav aria-label="Footer navigation">
			<h2>Explore</h2>
			<ul>
				{#each links as link (link.href)}
					<li><a href={resolve(link.href)}>{link.label}</a></li>
				{/each}
				<li>
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a
						href={FACEBOOK_URL}
						target="_blank"
						rel="noopener noreferrer"
						data-gtag-event="social_click"
						data-gtag-label="Facebook"
						data-gtag-category="engagement">Facebook</a
					>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</li>
			</ul>
		</nav>
	</div>
	<p class="copyright">© {new Date().getFullYear()} Fences Unlimited Inc.</p>
</footer>

<style>
	.site-footer {
		margin-top: 4rem;
		padding: 3rem 2rem 1.5rem;
		background-color: var(--color-nav-background);
		color: var(--color-text-dark);
		font-size: 1rem;
	}

	.footer-grid {
		max-width: 1200px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1.2fr 1.5fr 1fr;
		gap: 2rem;
	}

	h2 {
		font-size: 1.3rem;
		margin: 0 0 1rem;
	}

	p,
	address {
		margin: 0 0 1rem;
		font-style: normal;
		line-height: 1.5;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		line-height: 1.8;
	}

	.areas {
		columns: 2;
	}

	a {
		color: inherit;
	}

	a:hover {
		color: var(--color-primary);
	}

	.copyright {
		max-width: 1200px;
		margin: 2rem auto 0;
		padding-top: 1rem;
		border-top: 1px solid rgba(0, 0, 0, 0.15);
		font-size: 0.9rem;
		text-align: center;
	}

	@media (max-width: 860px) {
		.site-footer {
			padding: 2rem 1rem 1rem;
		}

		.footer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
