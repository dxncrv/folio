<script lang="ts">
	import Socials from '$lib/components/socials.svelte';
	import CareerTimeline from '$lib/components/career-timeline.svelte';
	import { getCanonicalUrl, DEFAULT_OG_IMAGE } from '$lib/seo';
</script>
<svelte:head>
	<title>Home - Aashay Mehta</title>
	<meta name="description" content="Full-stack developer with UX experience. 9+ years building accessible, multilingual, production-shipped web platforms from research to deployment." />
	<link rel="canonical" href={getCanonicalUrl('/')} />
	<meta property="og:title" content="Aashay Mehta - Full-Stack Developer & UX Engineer" />
	<meta property="og:description" content="I think like a researcher, design like an architect, and code like an engineer. Full-stack developer with UX experience across 9+ years of user-centered digital work." />
	<meta property="og:image" content={`${getCanonicalUrl('')}${DEFAULT_OG_IMAGE}`} />
	<meta property="og:image:width" content="800" />
	<meta property="og:image:height" content="800" />
	<meta property="og:url" content={getCanonicalUrl('/')} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={`${getCanonicalUrl('')}${DEFAULT_OG_IMAGE}`} />
</svelte:head>

<main>
	<!-- <p>I make webs</p> -->
	<h1>Aash</h1>
	<Socials />
	<div class="timeline-wrap">
		<CareerTimeline />
	</div>
</main>

<style>
	h1 {
		user-select: none;
		color: var(--accent);
		font-family: var(--font-ui);
		font-size: 5rem;
	}
	main {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		padding: 2rem 1rem 4rem;
	}

	.timeline-wrap {
		width: min(900px, 100%);
		margin-top: 4rem;
		padding: 0 0.5rem;
	}

	@media (max-width: 768px) {
		main {
			gap: 2rem;
		}
		h1 {
			line-height: 1;
			font-size: 4rem;
			text-wrap: wrap;
			text-align: center;
		}
	}
</style>
