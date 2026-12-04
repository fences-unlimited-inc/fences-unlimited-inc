// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			/** Caption of the example photo open in the ImageGrid dialog */
			exampleTopic?: string;
		}
		// interface Platform {}
	}
}

export {};
