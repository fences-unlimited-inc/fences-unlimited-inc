<script>
	import Tagline from '#lib/components/Tagline.svelte';
	import ImageGrid from '#lib/components/ImageGrid.svelte';
	import CTASection from '#lib/components/CTASection.svelte';
	import { EXAMPLE_TOPICS } from '#lib/example-topics.ts';
	import sportsField from '#lib/assets/sports-field.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import basketballCourt from '#lib/assets/basketball-court.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import industrialGate from '#lib/assets/industrial-gate.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import indoorWarehouse from '#lib/assets/indoor-warehouse.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import prisonGate from '#lib/assets/prison-gate.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import playground from '#lib/assets/playground.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import bollards from '#lib/assets/bollards.jpg?enhanced&w=1200;800;400&withoutEnlargement';
	import enclosuresAndDoors from '#lib/assets/enclosures-and-doors.jpg?enhanced&w=1200;800;400&withoutEnlargement';

	const commercialImages = [
		{
			src: sportsField,
			alt: 'Ballfield with tall backstop fencing and netting',
			caption: EXAMPLE_TOPICS.sports
		},
		{
			src: basketballCourt,
			alt: 'Black chain link fence enclosing an outdoor basketball court',
			caption: EXAMPLE_TOPICS.courts
		},
		{
			src: industrialGate,
			alt: 'Black steel security gate at a pool entrance',
			caption: EXAMPLE_TOPICS.industrialGates
		},
		{
			src: indoorWarehouse,
			alt: 'Wire mesh partition fencing inside a warehouse',
			caption: EXAMPLE_TOPICS.warehouse
		},
		{
			src: prisonGate,
			alt: 'Chain link security gate with yellow safety bollards',
			caption: EXAMPLE_TOPICS.prisons
		},
		{
			src: playground,
			alt: 'Chain link fence around a school playground',
			caption: EXAMPLE_TOPICS.playgrounds
		},
		{
			src: bollards,
			alt: 'Black bollards with rope barrier along a parking area',
			caption: EXAMPLE_TOPICS.bollards
		},
		{
			src: enclosuresAndDoors,
			alt: 'Wood slat enclosures with doors beneath elevated townhomes',
			caption: EXAMPLE_TOPICS.enclosures
		}
	];
</script>

<svelte:head>
	<title>Commercial Fencing in Nashville, TN | Fences Unlimited Inc.</title>
	<meta property="og:title" content="Commercial Fencing in Nashville, TN" />
	<meta
		name="description"
		content="Commercial fencing, security gates, sports enclosures, and more for businesses across Nashville and Middle Tennessee. Free quotes from Fences Unlimited Inc."
	/>
	<meta
		property="og:description"
		content="Commercial fencing, security gates, sports enclosures, and more for businesses across Nashville and Middle Tennessee. Free quotes from Fences Unlimited Inc."
	/>
</svelte:head>

<div class="commercial-section">
	<Tagline
		title="Commercial Fencing in Nashville, TN"
		mainTagline="Secure. Professional. Dependable."
		subTagline="Industrial-grade fencing solutions for your business infrastructure"
	/>

	<ImageGrid images={commercialImages} />

	<CTASection
		title="Need Industrial-Grade Fencing Solutions?"
		description="Our experienced team specializes in commercial and industrial fencing projects of all sizes. Contact us today to discuss your specific requirements."
		quoteButtonText="Request a Commercial Quote"
	/>
</div>

<style>
	.commercial-section {
		max-width: 1200px;
		margin: 3rem auto;
		padding: 0 2rem;
	}
</style>
