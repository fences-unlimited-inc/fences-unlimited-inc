<script lang="ts">
	import type { Picture } from 'vite-imagetools';

	interface Props {
		images: Array<{
			src: Picture;
			alt: string;
			caption: string;
		}>;
		columns?: number;
	}

	let { images, columns = 3 }: Props = $props();
</script>

<div class="image-grid" style="--columns: {columns}">
	{#each images as image (image.alt)}
		<figure class="image-card">
			<div class="placeholder-image">
				<enhanced:img
					src={image.src}
					alt={image.alt}
					sizes="(min-width: 861px) 380px, 100vw"
					loading="lazy"
				/>
			</div>
			<figcaption class="image-caption">{image.caption}</figcaption>
		</figure>
	{/each}
</div>

<style>
	.image-grid {
		display: grid;
		grid-template-columns: repeat(var(--columns), 1fr);
		gap: 2rem;
		margin-top: 3rem;
	}

	.image-card {
		text-align: center;
		margin: 0;
	}

	.placeholder-image {
		background-color: var(--color-background-light, #f5f5f5);
		border-radius: 8px;
		height: 250px;
		margin-bottom: 1rem;
		overflow: hidden;
	}

	.placeholder-image :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.image-caption {
		font-size: 1.2rem;
		color: var(--color-text-dark);
		margin: 0;
		font-weight: 500;
	}

	@media (max-width: 860px) {
		.image-grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
	}
</style>
