// Captions of the example photos on the residential and commercial pages.
// The photo dialog links to /contact?topic=<caption>, and the contact page only
// accepts a topic from this list, so a crafted link can't put arbitrary text on the page.
export const EXAMPLE_TOPICS = {
	privacy: 'Privacy Fencing',
	pool: 'Pool Enclosures',
	chainLink: 'Chain Link Fencing',
	wood: 'Wood Fencing',
	ornamental: 'Ornamental Fencing',
	pvc: 'PVC Fencing',
	customGates: 'Custom Gates',
	pet: 'Pet Containment',
	splitRail: 'Split Rail Farm Fence',
	framedFarm: 'Framed Farm Fence with Wire',
	sports: 'Sports Fields and Batting Cages',
	courts: 'Basketball courts, Tennis Courts, and Netting',
	industrialGates: 'Industrial Security Gates and Fencing',
	warehouse: 'Warehouse - Indoor',
	prisons: 'Prisons',
	playgrounds: 'Playgrounds',
	bollards: 'Bollards',
	enclosures: 'Enclosures and Doors'
} as const;

const KNOWN_TOPICS: ReadonlySet<string> = new Set(Object.values(EXAMPLE_TOPICS));

export function exampleTopicHref(topic: string) {
	return `/contact?topic=${encodeURIComponent(topic)}`;
}

/** Returns the topic if it is one of the example captions, otherwise null. */
export function parseExampleTopic(value: string | null): string | null {
	return value && KNOWN_TOPICS.has(value) ? value : null;
}
