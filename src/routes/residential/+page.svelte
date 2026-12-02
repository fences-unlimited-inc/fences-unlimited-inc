<script>
	import Tagline from '#lib/components/Tagline.svelte';
	import ImageGrid from '#lib/components/ImageGrid.svelte';
	import CTASection from '#lib/components/CTASection.svelte';

	const residentialImages = [
		{
			src: '/privacy-fence.jpg',
			alt: 'Horizontal wood privacy fence along a side yard',
			caption: 'Privacy Fencing'
		},
		{
			src: '/pool-fence.jpg',
			alt: 'Black ornamental fence around a backyard pool',
			caption: 'Pool Enclosures'
		},
		{
			src: '/chain-link.jpg',
			alt: 'Black vinyl-coated chain link fence around a yard',
			caption: 'Chain Link Fencing'
		},
		{
			src: '/wood-fence.jpg',
			alt: 'Shadowbox wood fence along a driveway',
			caption: 'Wood Fencing'
		},
		{
			src: '/ornamental-fence.jpg',
			alt: 'Wood X-rail fence with stacked-stone columns',
			caption: 'Ornamental Fencing'
		},
		{
			src: '/pvc-fence.jpg',
			alt: 'Black fence with arched gate around a patio',
			caption: 'PVC Fencing'
		},
		{
			src: '/custom-gate.jpg',
			alt: 'Arched wood double gate in a privacy fence',
			caption: 'Custom Gates'
		},
		{
			src: '/pet-fence.jpg',
			alt: 'Wood picket fence in front of a craftsman-style home',
			caption: 'Pet Containment'
		},
		{
			src: '/split-rail-farm.jpg',
			alt: 'Cedar split rail fence across a yard',
			caption: 'Split Rail Farm Fence'
		},
		{
			src: '/framed-farm.jpg',
			alt: 'Wood-framed farm fence with wire mesh',
			caption: 'Framed Farm Fence with Wire'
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
		title="Residential Fencing"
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
