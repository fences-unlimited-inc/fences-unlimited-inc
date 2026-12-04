<script>
	import Tagline from '#lib/components/Tagline.svelte';
	import ImageGrid from '#lib/components/ImageGrid.svelte';
	import CTASection from '#lib/components/CTASection.svelte';
	import { EXAMPLE_TOPICS } from '#lib/example-topics.ts';
	import privacyFence from '#lib/assets/privacy-fence.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import poolFence from '#lib/assets/pool-fence.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import chainLink from '#lib/assets/chain-link.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import woodFence from '#lib/assets/wood-fence.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import ornamentalFence from '#lib/assets/ornamental-fence.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import pvcFence from '#lib/assets/pvc-fence.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import customGate from '#lib/assets/custom-gate.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import petFence from '#lib/assets/pet-fence.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import splitRailFarm from '#lib/assets/split-rail-farm.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import framedFarm from '#lib/assets/framed-farm.jpg?enhanced&w=1200;800;400&withoutEnlargement';

	const residentialImages = [
		{
			src: privacyFence,
			alt: 'Horizontal wood privacy fence along a side yard',
			caption: EXAMPLE_TOPICS.privacy
		},
		{
			src: poolFence,
			alt: 'Black ornamental fence around a backyard pool',
			caption: EXAMPLE_TOPICS.pool
		},
		{
			src: chainLink,
			alt: 'Black vinyl-coated chain link fence around a yard',
			caption: EXAMPLE_TOPICS.chainLink
		},
		{
			src: woodFence,
			alt: 'Shadowbox wood fence along a driveway',
			caption: EXAMPLE_TOPICS.wood
		},
		{
			src: ornamentalFence,
			alt: 'Wood X-rail fence with stacked-stone columns',
			caption: EXAMPLE_TOPICS.ornamental
		},
		{
			src: pvcFence,
			alt: 'Black fence with arched gate around a patio',
			caption: EXAMPLE_TOPICS.pvc
		},
		{
			src: customGate,
			alt: 'Arched wood double gate in a privacy fence',
			caption: EXAMPLE_TOPICS.customGates
		},
		{
			src: petFence,
			alt: 'Wood picket fence in front of a craftsman-style home',
			caption: EXAMPLE_TOPICS.pet
		},
		{
			src: splitRailFarm,
			alt: 'Cedar split rail fence across a yard',
			caption: EXAMPLE_TOPICS.splitRail
		},
		{
			src: framedFarm,
			alt: 'Wood-framed farm fence with wire mesh',
			caption: EXAMPLE_TOPICS.framedFarm
		}
	];
</script>

<svelte:head>
	<title>Residential Fencing in Nashville, TN | Fences Unlimited Inc.</title>
	<meta property="og:title" content="Residential Fencing in Nashville, TN" />
	<meta
		name="description"
		content="Enhance your home's security and curb appeal with high-quality residential fences from Fences Unlimited Inc. in Nashville and Middle Tennessee."
	/>
	<meta
		property="og:description"
		content="Enhance your home's security and curb appeal with high-quality residential fences from Fences Unlimited Inc. in Nashville and Middle Tennessee."
	/>
</svelte:head>

<div class="residential-section">
	<Tagline
		title="Residential Fence Installation in Nashville, TN"
		mainTagline="Beautiful. Durable. Affordable."
		subTagline="Quality fencing solutions for your home"
	/>

	<ImageGrid images={residentialImages} />

	<CTASection
		title="Ready to Enhance Your Home with a Quality Fence?"
		description="Our team of experts is ready to help you choose the perfect fencing solution for your home."
		quoteButtonText="Get a Free Quote"
	/>
</div>

<style>
	.residential-section {
		max-width: 1200px;
		margin: 3rem auto;
		padding: 0 2rem;
	}
</style>
