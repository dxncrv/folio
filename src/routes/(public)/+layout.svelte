<script>
	import 'iconify-icon';
	import Header from '$lib/components/header.svelte';
	import Timemachine from '$lib/components/timemachine.svelte';
	import { Circle } from '$lib';
	import { generatePersonGraph } from '$lib/seo';
	const personGraph = generatePersonGraph();
</script>
<svelte:head>
		<link rel="icon" type="image/png" href="/favicon.png" />
		<script type="application/ld+json">{@html JSON.stringify(personGraph)}</script>
</svelte:head>
<Header />
<slot />
<footer>
	<p>
	<iconify-icon icon="ic:twotone-copyright" width="18" height="18" aria-label="copyright"></iconify-icon>
		{new Date().getFullYear()} with
		<iconify-icon icon="line-md:heart-filled" width="18" height="18" aria-label="love"></iconify-icon>
		by @dxncrv
	<a href="/start" aria-label="start page">
		<iconify-icon icon="ic:twotone-admin-panel-settings" width="18" height="18" aria-label="start page"></iconify-icon>
	</a>
	</p>
</footer>

<style>
	footer p {
		display: flex;
		align-items: center;
		min-height: 24px;
		gap: 0.5rem;
	}
</style>
<Timemachine/>
<Circle />
