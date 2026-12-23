<script lang="ts">
	import Tagline from '#lib/components/Tagline.svelte';
	import { PHONE_NUMBER, PHONE_NUMBER_HREF } from '#lib/constants.ts';
	import Button from '#lib/components/Button.svelte';
	import { parseExampleTopic } from '#lib/example-topics.ts';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';

	let formElement = $state<HTMLFormElement>();
	let formSubmitted = $state(false);
	let submissionError = $state(false);
	let isSubmitting = $state(false);

	// Set when the visitor came from an example photo (/contact?topic=Wood+Fencing).
	// Read in the browser because the page is prerendered without a query string, and
	// on every navigation because SvelteKit keeps this component when only the query
	// changes (e.g. the nav's plain /contact link from /contact?topic=...).
	let topic = $state<string | null>(null);
	let comments = $state('');
	let prefilledComments = '';

	afterNavigate(() => {
		topic = parseExampleTopic(page.url.searchParams.get('topic'));
		const next = topic ? `I'd like to learn more about ${topic}.` : '';
		// Only replace text we filled in, never what the visitor typed
		if (!comments || comments === prefilledComments) comments = next;
		prefilledComments = next;
	});

	const fenceTypes = [
		'Wood',
		'Chain Link',
		'Aluminum',
		'PVC',
		'Farm Fence',
		'Steel',
		'Commercial Chain Link'
	];

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (isSubmitting) return;

		isSubmitting = true;
		const formData = new FormData(formElement);

		// Process form data to handle multiple checkbox selections
		const formDataObj: { [id: string | 'fence-types']: string | string[] } = {
			'fence-types': <string[]>[]
		};
		for (const [key, value] of formData.entries()) {
			if (key === 'fence-types') {
				const types = formDataObj[key] as string[];
				types.push(value as string);
			} else {
				formDataObj[key] = value as string;
			}
		}
		const json = JSON.stringify(formDataObj);

		try {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json'
				},
				body: json
			});
			isSubmitting = false;
			const result = await response.json();
			if (result.success) {
				console.log(result);
				formSubmitted = true;
				const g = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
				g?.('event', 'generate_lead', {
					event_category: 'contact_form',
					fence_types: (formDataObj['fence-types'] as string[]).join(', ') || 'none',
					topic: topic ?? 'none'
				});
			} else {
				console.error('Form submission failed:', result);
				submissionError = true;
				const g = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
				g?.('event', 'form_submit_error', { event_category: 'contact_form' });
			}
		} catch (error) {
			console.error('Form submission error:', error);
			submissionError = true;
			const g = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
			g?.('event', 'form_submit_error', { event_category: 'contact_form' });
		}
	}
</script>

<svelte:head>
	<title>Get a Free Fence Estimate | Fences Unlimited Inc.</title>
	<meta property="og:title" content="Get a Free Fence Estimate" />
	<meta
		name="description"
		content="Request a free fence estimate from Fences Unlimited Inc. Call (615) 299-9979 or send us your project details. Serving Nashville and Middle Tennessee."
	/>
	<meta
		property="og:description"
		content="Request a free fence estimate from Fences Unlimited Inc. Call (615) 299-9979 or send us your project details. Serving Nashville and Middle Tennessee."
	/>
	<script src="https://web3forms.com/client/script.js" async defer></script>
</svelte:head>

<div class="contact-page">
	{#if topic}
		<Tagline
			title={`Let's Talk About ${topic}`}
			mainTagline="Questions, ideas, or options: we're happy to help"
		/>
	{:else}
		<Tagline
			title="Contact Us for a Free Fence Estimate"
			mainTagline="Let's Build Your Perfect Fence Together"
		/>
	{/if}

	<div class="contact-content">
		<section class="contact-info">
			<h2>Our Contact Information</h2>
			<div class="info-block">
				<h3>Address</h3>
				<address>
					Doug &amp Tracy Langston<br />
					P.O. Box 233<br />
					Joelton, Tennessee 37080
				</address>
			</div>

			<div class="info-block">
				<h3>Get in Touch</h3>
				<p>
					<strong>Phone:</strong>
					<a
						href={PHONE_NUMBER_HREF}
						rel="external"
						data-gtag-event="phone_call"
						data-gtag-category="conversion">{PHONE_NUMBER}</a
					><br />
					<strong>Email:</strong>
					<a
						href="mailto:contact@fencesunlimitedinc.com"
						data-gtag-event="email_click"
						data-gtag-category="conversion">contact@fencesunlimitedinc.com</a
					>
				</p>
			</div>
		</section>

		<section class="contact-form">
			<h2>Request Information</h2>

			{#if formSubmitted}
				<div class="success-message">
					<h3>Thank You!</h3>
					<p>
						Your request has been submitted successfully. We'll get back to you as soon as possible.
					</p>
				</div>
			{:else}
				{#if submissionError}
					<div class="error-message">
						<p>There was an error submitting your form. Please try again or contact us directly.</p>
					</div>
				{/if}

				<form bind:this={formElement} onsubmit={handleSubmit}>
					<input type="hidden" name="access_key" value="99226058-4277-4d38-95fa-4aa669cb9be8" />
					<input
						type="hidden"
						name="subject"
						value={topic ? `Website question: ${topic}` : 'Website form lead'}
					/>
					{#if topic}
						<input type="hidden" name="topic" value={topic} />
					{/if}
					<input type="hidden" name="from_name" value="Web Form" />
					<input type="checkbox" name="botcheck" class="hidden" style="display: none;" />

					<div class="form-group">
						<label for="name">Name *</label>
						<input
							type="text"
							id="name"
							name="name"
							required
							autocomplete="name"
							placeholder="Your full name"
						/>
					</div>

					<div class="form-group">
						<label for="phone">Phone Number *</label>
						<input
							type="tel"
							id="phone"
							name="phone"
							required
							autocomplete="tel"
							placeholder="(XXX) XXX-XXXX"
						/>
					</div>

					<div class="form-group">
						<label for="email">Email Address</label>
						<input
							type="email"
							id="email"
							name="email"
							autocomplete="email"
							placeholder="your@email.com"
						/>
					</div>

					<div class="form-group">
						<label for="address">Address</label>
						<textarea
							id="address"
							name="address"
							autocomplete="street-address"
							placeholder="Jobsite address"
							rows="3"
						></textarea>
					</div>

					<div class="form-group fence-types">
						<label for="fence-types-selection" class="fence-types-label">
							Interested in: (Select all that apply)
						</label>
						<div class="checkbox-grid" id="fence-types-selection">
							{#each fenceTypes as type (type)}
								<label class="checkbox-label">
									<input type="checkbox" name="fence-types" value={type} />
									{type}
								</label>
							{/each}
						</div>
					</div>

					<div class="form-group">
						<label for="comments">Additional Comments or Questions</label>
						<textarea
							id="comments"
							name="comments"
							rows="4"
							bind:value={comments}
							placeholder="Tell us more about your project..."
						></textarea>
					</div>
					<div class="form-group">
						<div class="h-captcha" data-captcha="true" id="captcha"></div>
					</div>

					<Button type="submit" disabled={isSubmitting} fullWidth={true}>Submit Request</Button>
				</form>
			{/if}
		</section>
	</div>
</div>

<style>
	.contact-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.contact-content {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 3rem;
	}

	.contact-info {
		background-color: var(--color-surface);
		padding: 2rem;
		border-radius: 8px;
		height: fit-content;
	}

	.info-block {
		margin-bottom: 2rem;
	}

	.info-block:last-child {
		margin-bottom: 0;
	}

	.info-block h3 {
		margin-bottom: 0.5rem;
		color: var(--color-text);
	}

	.contact-form {
		background-color: var(--color-page);
		padding: 2rem;
		border-radius: 8px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	}

	.form-group {
		margin-bottom: 1.5rem;
	}

	label {
		display: block;
		margin-bottom: 0.5rem;
		font-weight: 500;
	}

	input[type='text'],
	input[type='tel'],
	input[type='email'],
	textarea {
		box-sizing: border-box;
		width: 100%;
		padding: 0.75rem;
		border: 1px solid #ddd;
		border-radius: 4px;
		font-size: 1rem;
	}

	.fence-types {
		margin-top: 1.5rem;
	}

	.checkbox-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1rem;
		margin-top: 0.5rem;
	}

	.checkbox-label {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: normal;
	}

	.success-message {
		background-color: #f0fff4;
		color: var(--color-text-dark);
		border: 1px solid #68d391;
		border-radius: 8px;
		padding: 2rem;
		text-align: center;
		animation: fadeIn 0.5s ease-in-out;
	}

	.success-message h3 {
		color: #2f855a;
		font-size: 1.5rem;
		margin-bottom: 1rem;
	}

	.success-message p {
		margin-bottom: 1rem;
		line-height: 1.6;
	}

	.error-message {
		background-color: #fff5f5;
		border: 1px solid #fc8181;
		border-radius: 8px;
		padding: 1rem;
		margin-bottom: 1.5rem;
		color: #c53030;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(-10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (max-width: 860px) {
		.contact-content {
			grid-template-columns: minmax(0, 1fr);
		}

		.contact-page {
			padding: 1rem;
		}

		.contact-form {
			order: 1;
		}

		.contact-info {
			order: 2;
		}
	}

	/* The hCaptcha widget is a fixed 302px wide, so give it room on phones */
	@media (max-width: 430px) {
		.contact-form,
		.contact-info {
			padding: 1rem;
		}
	}

	@media (max-width: 359px) {
		.h-captcha {
			margin-inline: -1rem;
		}

		/* Keeps the email address on one line inside the card */
		.contact-info a {
			font-size: 0.9em;
		}
	}
</style>
