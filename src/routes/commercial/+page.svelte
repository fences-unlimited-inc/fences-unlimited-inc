<script>
	import Tagline from '$lib/components/Tagline.svelte';
	import ImageGrid from '$lib/components/ImageGrid.svelte';
	import CTASection from '$lib/components/CTASection.svelte';

	const commercialImages = [
		{
			src: '/sports-field.jpg',
			alt: 'Ballfield with tall backstop fencing and netting',
			caption: 'Sports Fields and Batting Cages'
		},
		{
			src: '/basketball-court.jpg',
			alt: 'Black chain link fence enclosing an outdoor basketball court',
			caption: 'Basketball courts, Tennis Courts, and Netting'
		},
		{
			src: '/industrial-gate.jpg',
			alt: 'Black steel security gate at a pool entrance',
			caption: 'Industrial Security Gates and Fencing'
		},
		{
			src: '/indoor-warehouse.jpg',
			alt: 'Wire mesh partition fencing inside a warehouse',
			caption: 'Warehouse - Indoor'
		},
		{
			src: '/prison-gate.jpg',
			alt: 'Chain link security gate with yellow safety bollards',
			caption: 'Prisons'
		},
		{
			src: '/playground.jpg',
			alt: 'Chain link fence around a school playground',
			caption: 'Playgrounds'
		},
		{
			src: '/bollards.jpg',
			alt: 'Black bollards with rope barrier along a parking area',
			caption: 'Bollards'
		},
		{
			src: '/enclosures-and-doors.jpg',
			alt: 'Wood slat enclosures with doors beneath elevated townhomes',
			caption: 'Enclosures and Doors'
		}
	];
</script>

<svelte:head>
	<title>Commercial Fencing in Nashville, TN | Fences Unlimited Inc.</title>
	<meta property="og:title" content="Commercial Fencing in Nashville, TN" />
	<meta
		name="description"
		content="Secure your commercial property with custom fencing, security gates, sports enclosures, and more. Fences Unlimited Inc. delivers solutions for businesses all across Nashville and Middle Tennessee."
	/>
	<meta
		property="og:description"
		content="Secure your commercial property with custom fencing, security gates, sports enclosures, and more. Fences Unlimited Inc. delivers solutions for businesses all across Nashville and Middle Tennessee."
	/>
</svelte:head>

<div class="commercial-section">
	<Tagline
		title="Commercial Fencing"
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
