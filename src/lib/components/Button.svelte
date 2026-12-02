<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import Icon from './Icon.svelte';

	interface Props extends HTMLAttributes<HTMLElement> {
		href?: string;
		type?: 'button' | 'submit' | 'reset';
		variant?: 'primary' | 'secondary' | 'call' | 'quote' | 'residential' | 'commercial';
		fullWidth?: boolean;
		disabled?: boolean;
		iconName?: string;
		iconSize?: number;
		iconColor?: string;
		children?: Snippet;
	}

	let {
		href,
		type = 'button',
		variant = 'primary',
		fullWidth = false,
		disabled = false,
		iconName,
		iconSize = 16,
		iconColor = 'currentColor',
		children,
		...rest
	}: Props = $props();
</script>

{#if href}
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a {href} role="button" class="button {variant}" class:full-width={fullWidth} {...rest}>
		{#if iconName}
			<span class="icon">
				<Icon name={iconName} size={iconSize} color={iconColor} />
			</span>
		{/if}
		{@render children?.()}
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button {type} class="button {variant}" class:full-width={fullWidth} {disabled} {...rest}>
		{#if iconName}
			<span class="icon">
				<Icon name={iconName} size={iconSize} color={iconColor} />
			</span>
		{/if}
		{@render children?.()}
	</button>
{/if}

<style>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 1rem 2rem;
		border-radius: 4px;
		font-size: 1.1rem;
		font-weight: 600;
		text-decoration: none;
		cursor: pointer;
		border: none;
		transition: all 0.2s ease-in-out;
		gap: 0.5rem;
	}

	.button:hover:not(:disabled) {
		transform: translateY(-2px);
	}

	.full-width {
		width: 100%;
	}

	.primary {
		background-color: var(--color-primary);
		color: white;
	}

	.primary:hover:not(:disabled) {
		background-color: var(--color-primary-dark);
	}

	.secondary {
		background-color: #f8f8f8;
		color: var(--color-text-dark, #333);
		border: 1px solid #ddd;
	}

	.secondary:hover:not(:disabled) {
		background-color: #eaeaea;
	}

	/* Two-colour CTA palette from the site design (white text >= 6:1 contrast):
	   brand maroon for primary actions, navy for secondary ones. */
	.call,
	.commercial {
		background-color: var(--color-secondary);
		color: white;
	}

	.call:hover:not(:disabled),
	.commercial:hover:not(:disabled) {
		background-color: var(--color-secondary-dark);
	}

	.quote,
	.residential {
		background-color: var(--color-primary);
		color: white;
	}

	.quote:hover:not(:disabled),
	.residential:hover:not(:disabled) {
		background-color: var(--color-primary-dark);
	}

	.button:disabled {
		background-color: #cccccc;
		color: #666666;
		cursor: not-allowed;
	}

	.icon {
		display: flex;
		align-items: center;
	}

	@media (max-width: 860px) {
		.button.full-width {
			padding: 1rem 0;
			box-sizing: border-box;
		}
	}
</style>
