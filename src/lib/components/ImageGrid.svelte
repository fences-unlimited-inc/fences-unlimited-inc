<script lang="ts">
	import type { Picture } from 'vite-imagetools';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import Button from './Button.svelte';
	import { PHONE_NUMBER, PHONE_NUMBER_HREF } from '#lib/constants.ts';
	import { exampleTopicHref } from '#lib/example-topics.ts';

	interface Props {
		images: Array<{
			src: Picture;
			alt: string;
			caption: string;
		}>;
		columns?: number;
	}

	let { images, columns = 3 }: Props = $props();

	const headingId = $props.id();
	let dialog = $state<HTMLDialogElement>();

	// The open photo lives in the history entry (shallow routing), so the phone's
	// back button or back swipe closes the photo instead of leaving the page.
	const current = $derived(images.find((image) => image.caption === page.state.exampleTopic));

	$effect(() => {
		if (!dialog) return;
		if (current && !dialog.open) dialog.showModal();
		if (!current && dialog.open) dialog.close();
	});

	function openPhoto(caption: string) {
		// Shallow navigation to the URL we are already on, so there is no route to resolve
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		goto(page.url.href, { shallow: true, state: { exampleTopic: caption } });
	}

	function closePhoto() {
		// Pop the entry openPhoto pushed; the effect above then closes the dialog
		if (page.state.exampleTopic) history.back();
	}

	function onCancel(event: Event) {
		// Escape key: go back through history like the close button does
		event.preventDefault();
		closePhoto();
	}

	function onClose() {
		// The browser can close the dialog itself without a cancel event (Chrome skips
		// cancel for Android back or Escape when the page has no recent user activation).
		// Pop the history entry too, or the state would still say the photo is open and
		// tapping the same photo again would do nothing.
		if (dialog?.isConnected) closePhoto();
	}

	function onDialogClick(event: MouseEvent) {
		// A click on the dialog itself (not its content) is a click on the backdrop
		if (event.target === dialog) closePhoto();
	}
</script>

<div class="image-grid" style="--columns: {columns}">
	{#each images as image (image.alt)}
		<div class="image-card">
			<button
				type="button"
				class="image-card-button"
				aria-haspopup="dialog"
				onclick={() => openPhoto(image.caption)}
				data-gtag-event="example_click"
				data-gtag-category="examples"
				data-gtag-label={image.caption}
			>
				<span class="placeholder-image">
					<enhanced:img
						src={image.src}
						alt={image.alt}
						sizes="(min-width: 861px) 380px, 100vw"
						loading="lazy"
					/>
					<span class="expand-badge" aria-hidden="true">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<polyline points="15 3 21 3 21 9"></polyline>
							<polyline points="9 21 3 21 3 15"></polyline>
							<line x1="21" y1="3" x2="14" y2="10"></line>
							<line x1="3" y1="21" x2="10" y2="14"></line>
						</svg>
					</span>
				</span>
				<span class="image-caption">{image.caption}</span>
			</button>
		</div>
	{/each}
</div>

<!-- Escape is handled by the cancel event; the click handler only catches backdrop clicks -->
<dialog
	bind:this={dialog}
	class="example-dialog"
	data-example-dialog
	aria-labelledby={headingId}
	oncancel={onCancel}
	onclose={onClose}
	onclick={onDialogClick}
>
	{#if current}
		<div class="dialog-layout">
			<div class="dialog-image">
				<enhanced:img
					src={current.src}
					alt={current.alt}
					sizes="(min-width: 861px) 960px, 100vw"
					loading="eager"
				/>
			</div>
			<div class="dialog-body">
				<h2 id={headingId}>{current.caption}</h2>
				<p>
					Every project is a little different. Tell us what you have in mind and we'll walk you
					through the options.
				</p>
				<div class="dialog-actions">
					<Button
						href={exampleTopicHref(current.caption)}
						variant="quote"
						fullWidth={true}
						data-gtag-event="example_contact_click"
						data-gtag-category="examples"
						data-gtag-label={current.caption}
					>
						Ask Us About This
					</Button>
					<Button
						href={PHONE_NUMBER_HREF}
						variant="call"
						iconName="phone"
						fullWidth={true}
						data-gtag-event="phone_call"
						data-gtag-category="conversion"
						data-gtag-params={JSON.stringify({ source: 'example_dialog', topic: current.caption })}
					>
						Call {PHONE_NUMBER}
					</Button>
				</div>
			</div>
			<button type="button" class="close-button" aria-label="Close photo" onclick={closePhoto}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<line x1="18" y1="6" x2="6" y2="18"></line>
					<line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</button>
		</div>
	{/if}
</dialog>

<style>
	/* Mobile first: one column of cards, full-screen photo dialog */
	.image-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
		margin-top: 3rem;
	}

	.image-card {
		margin: 0;
	}

	.image-card-button {
		display: block;
		width: 100%;
		padding: 0;
		border: none;
		background: none;
		font: inherit;
		color: inherit;
		text-align: center;
		cursor: pointer;
		border-radius: 8px;
		-webkit-tap-highlight-color: transparent;
	}

	.image-card-button:focus-visible {
		outline: 3px solid var(--color-focus);
		outline-offset: 4px;
	}

	.placeholder-image {
		position: relative;
		display: block;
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
		transition: transform 0.3s ease;
	}

	.expand-badge {
		position: absolute;
		right: 0.75rem;
		bottom: 0.75rem;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		background-color: rgba(255, 255, 255, 0.92);
		color: var(--color-text-dark);
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
	}

	.image-caption {
		display: block;
		font-size: 1.2rem;
		color: var(--color-text);
		margin: 0;
		font-weight: 500;
	}

	.image-card-button:active .placeholder-image :global(img) {
		transform: scale(1.02);
	}

	@media (hover: hover) {
		.image-card-button:hover .placeholder-image :global(img) {
			transform: scale(1.04);
		}

		.image-card-button:hover .image-caption {
			color: var(--color-accent-text);
		}
	}

	/* Keep the page behind the dialog from scrolling */
	:global(html:has(dialog[data-example-dialog][open])) {
		overflow: hidden;
	}

	.example-dialog {
		width: 100%;
		max-width: 100%;
		height: 100%;
		max-height: 100%;
		margin: 0;
		padding: 0;
		border: none;
		background-color: var(--color-page);
		color: inherit;
		overscroll-behavior: contain;
	}

	.example-dialog::backdrop {
		background-color: rgba(0, 0, 0, 0.75);
	}

	.dialog-layout {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.dialog-image {
		flex: 1;
		min-height: 0;
		background-color: #111;
	}

	.dialog-image :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.dialog-body {
		padding: 1.25rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom));
		overflow-y: auto;
	}

	.dialog-body h2 {
		margin: 0 0 0.5rem;
		font-size: 1.4rem;
		color: var(--color-text);
	}

	.dialog-body p {
		margin: 0 0 1.25rem;
		line-height: 1.5;
	}

	.dialog-actions {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	/* Button only sizes full-width buttons this way below 861px, but short landscape
	   phones can be wider than that */
	.dialog-actions :global(.button) {
		box-sizing: border-box;
	}

	.close-button {
		position: absolute;
		top: calc(0.75rem + env(safe-area-inset-top));
		right: calc(0.75rem + env(safe-area-inset-right));
		display: flex;
		align-items: center;
		justify-content: center;
		width: 3rem;
		height: 3rem;
		padding: 0;
		border: none;
		border-radius: 50%;
		background-color: rgba(0, 0, 0, 0.6);
		color: #fff;
		cursor: pointer;
	}

	.close-button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}

	/* Phones held sideways: photo beside the text so both fit on the short screen */
	@media (orientation: landscape) and (max-height: 500px) {
		.dialog-layout {
			flex-direction: row;
		}

		.dialog-body {
			flex: 0 0 40%;
			padding: calc(1rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
				calc(1rem + env(safe-area-inset-bottom)) 1rem;
		}

		.dialog-body h2 {
			/* Keep the heading and the text below it clear of the close button in the corner */
			min-height: 3rem;
			padding-right: 3.5rem;
		}
	}

	@media (min-width: 861px) {
		.image-grid {
			grid-template-columns: repeat(var(--columns), 1fr);
			gap: 2rem;
		}
	}

	/* Larger screens: a centered dialog rather than a full-screen one */
	@media (min-width: 861px) and (min-height: 501px) {
		.example-dialog {
			width: min(960px, 92vw);
			height: auto;
			max-height: 92dvh;
			margin: auto;
			border-radius: 8px;
		}

		.dialog-layout {
			height: auto;
			max-height: 92dvh;
		}

		.dialog-image {
			flex: 0 1 auto;
			height: min(65dvh, 640px);
		}

		.dialog-body {
			padding: 1.5rem 2rem 2rem;
		}

		.dialog-actions {
			flex-direction: row;
		}
	}
</style>
