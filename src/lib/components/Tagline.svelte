<script lang="ts">
	interface Props {
		title: string;
		mainTagline: string;
		subTagline?: string;
	}

	let { title, mainTagline, subTagline }: Props = $props();
</script>

<div class="page-header">
	<h1>{title}</h1>
	<div class="tagline">
		<p class="main-tagline">{mainTagline}</p>
		{#if subTagline}
			<p class="sub-tagline">{subTagline}</p>
		{/if}
	</div>
</div>

<style>
	.page-header {
		text-align: center;
		margin-bottom: 3rem;
	}

	h1 {
		color: var(--color-text-dark);
		/* Scales down on narrow screens so long, keyword-rich headings don't wrap excessively */
		font-size: clamp(1.9rem, 4vw + 0.75rem, 2.8rem);
		line-height: 1.15;
		text-wrap: balance;
		margin-bottom: 2rem;
		text-align: center;
	}

	.tagline {
		text-align: center;
		margin-bottom: 3rem;
	}

	.main-tagline {
		font-size: 2rem;
		font-weight: 600;
		color: var(--color-primary);
		margin: 0 0 0.5rem 0;
	}

	.sub-tagline {
		font-size: 1.2rem;
		color: var(--color-text-muted);
		margin: 0;
	}

	@media (max-width: 768px) {
		h1 {
			margin-bottom: 1rem;
		}

		.main-tagline {
			font-size: 1.6rem;
		}

		.sub-tagline {
			font-size: 1rem;
		}
	}
</style>
