<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Tagline from '#lib/components/Tagline.svelte';
	import CTASection from '#lib/components/CTASection.svelte';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page Not Found' : 'Something Went Wrong'} | Fences Unlimited Inc.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="error-page">
	<Tagline
		title={notFound ? 'Page Not Found' : 'Something Went Wrong'}
		mainTagline={notFound
			? "We couldn't find the page you were looking for."
			: 'Please try again in a moment.'}
	/>

	<ul class="links">
		<li><a href={resolve('/')}>Home</a></li>
		<li><a href={resolve('/residential')}>Residential Fencing</a></li>
		<li><a href={resolve('/commercial')}>Commercial Fencing</a></li>
		<li><a href={resolve('/contact')}>Contact Us</a></li>
	</ul>

	<CTASection
		title="Looking for a Fence Contractor?"
		description="Call us or request a free estimate for your residential or commercial project."
	/>
</div>

<style>
	.error-page {
		max-width: 1200px;
		margin: 3rem auto;
		padding: 0 2rem;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1rem 2rem;
		list-style: none;
		padding: 0;
		font-size: 1.2rem;
	}

	.links a {
		color: var(--color-accent-text);
	}
</style>
