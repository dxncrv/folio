<script lang="ts">
	import Socials from '$lib/components/socials.svelte';
	import CareerTimeline from '$lib/components/career-timeline.svelte';
	import Letter from './about/blocks/letter.svelte';
	import Stack from '$lib/components/stack.svelte';
	import Card from '$lib/components/project-card.svelte';
	import Contact from '$lib/components/contact.svelte';
	import { Projects } from '$lib/store.svelte';
	import { goto } from '$app/navigation';

	$effect(() => {
		if (Projects.all.length === 0) Projects.fetchProjects();
	});
	const works = $derived(
		[...Projects.selected]
			.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
			.slice(0, 3)
	);
	import { getCanonicalUrl, DEFAULT_OG_IMAGE, generateProfilePage } from '$lib/seo';
	const profilePage = generateProfilePage();
</script>
<svelte:head>
	<title>Home - Aashay Mehta</title>
	<meta name="description" content="Full-stack developer with UX experience. 9+ years building accessible, multilingual, production-shipped web platforms from research to deployment." />
	<link rel="canonical" href={getCanonicalUrl('/')} />
	<script type="application/ld+json">{@html JSON.stringify(profilePage)}</script>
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
	<h1>Aash<span class="sr-only">ay Mehta</span></h1>
	<Socials />
	<div class="timeline-wrap">
		<CareerTimeline />
	</div>
	<div class="diff-wrap">
		<div class="diff-card">
			<h2 class="diff-title">a working theory</h2>
			<p>
				What is the differentiator that sets me apart? with recent developments in the AI space i
				see a lot of under-utilized potential in using local models to build self-malleable software
				products, I have a year's worth of experience moving in this direction using local models
				with llama.cpp and pi coding agent on a 32gb offline machine and building a harness around it
				that can malleate software you own.
			</p>
			<p>
				If this is the direction that's going to make using AI sustainable on a larger scale,
				considering inference costs, environmental costs, and future of computing as communication
				with machines become humanized, then the biggest human differentiator is domain knowledge,
				curiosity, and vocabulary - which is what I bring
			</p>
			<span class="date-note">last updated Dec 25, 2026</span>
		</div>
	</div>
	<h2 class="works-title">Selected Works</h2>
	<div class="works-grid">
		{#each works as project (project.title)}
			<div class="work">
				<Card {project} />
			</div>
		{/each}
	</div>
	<div class="see-more">
		<button class="primary" onclick={() => goto('/projects')}>See other Projects</button>
	</div>
	<div class="letter-wrap">
		<div class="letter-row">
			<div class="stack-side">
				<enhanced:img class="headshot" src="/static/assets/aashay.jpg" alt="Aashay Mehta" />
				<p class="titles">Senior Fullstack <b>Engineer</b><br />UX/UI <b>Designer</b></p>
				<Stack />
				<p class="location">Vancouver, BC</p>
			</div>
			<Letter markdownContent={{ hello: '', resume: '', pubs: '' }} introOnly />
		</div>
		<p class="cta"><span>Check out my</span> <span class="cta-links"><a href="/about#resume">Resume</a> or <a href="/about#papers">Publications</a></span> <span>here</span></p>
	</div>
	<Contact />
</main>

<style>
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
		border: 0;
	}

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
		gap: 2rem;
		padding: 5rem 0 4rem;
	}

	.timeline-wrap {
		width: min(900px, 100%);
		margin-top: 4rem;
		padding: 0 1.5rem;
	}

	.stack-side {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}
	.headshot {
		height: 10rem;
		width: 10rem;
		object-fit: cover;
		border-radius: 2rem;
	}
	.titles {
		margin: 0;
		text-align: center;
		font-size: calc(var(--font-size) * 1.15);
		line-height: calc(var(--line-height) * 1.5);
	}
	.location {
		margin: 0;
		text-align: center;
		font-family: var(--font-read);
		font-size: 0.85rem;
		color: var(--font-color);
	}

	.letter-wrap {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2rem;
	}
	.letter-row {
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		flex-wrap: wrap;
	}
	.cta {
		margin: 0;
		text-align: center;
	}
	.cta a {
		font-family: var(--font-ui);
		font-size: 1rem;
		background: linear-gradient(25deg, var(--body-bg), var(--bg));
		color: var(--contrast);
		border: 1px solid var(--outline);
		border-radius: 0.5rem;
		padding: 0.5rem 1rem;
		margin: 0 0.5rem;
		text-decoration: none;
	}
	.cta a:hover {
		color: var(--accent);
		border-color: var(--accent);
	}

	.diff-wrap {
		width: min(900px, 100%);
		padding: 0 1.5rem;
	}
	.diff-card {
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(120% 140% at 12% 0%, color-mix(in srgb, var(--accent) 9%, var(--bg)) 0%, transparent 55%),
			radial-gradient(120% 160% at 88% 100%, color-mix(in srgb, var(--accent-dim) 12%, var(--bg)) 0%, transparent 60%),
			var(--bg);
		border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--font-dim));
		border-radius: 1.5rem;
		padding: 3rem 3.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		box-shadow: 0 0 70px color-mix(in srgb, var(--accent) 10%, transparent);
	}
	/* slow drifting aurora behind the words */
	.diff-card::before {
		content: '';
		position: absolute;
		inset: -30%;
		background:
			radial-gradient(55% 55% at 28% 30%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 70%),
			radial-gradient(50% 50% at 76% 72%, color-mix(in srgb, var(--accent-dim) 15%, transparent), transparent 70%);
		animation: diff-drift 16s ease-in-out infinite alternate;
		pointer-events: none;
	}
	.diff-card > * {
		position: relative;
	}
	@keyframes diff-drift {
		from { transform: translate3d(-4%, -3%, 0) scale(1); }
		to { transform: translate3d(4%, 3%, 0) scale(1.06); }
	}
	.diff-title {
		margin: 0;
		font-family: var(--font-ui);
		color: var(--accent);
		font-size: 1.5rem;
		text-align: center;
	}
	.diff-tag {
		font-family: var(--font-ui);
		font-size: 0.8rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--font-color);
	}
	.diff-card p {
		margin: 0;
		font-family: var(--font-read);
		line-height: calc(var(--line-height) * 2.2);
		color: var(--contrast);
	}
	.diff-card b {
		color: var(--accent);
		font-weight: 600;
	}
	.diff-card a {
		color: var(--hyperlink);
		text-decoration: none;
	}
	.diff-card a:hover {
		color: var(--accent);
	}
	@media (max-width: 768px) {
		.diff-card {
			padding: 2rem 1.5rem;
		}
	}

	.works-title {
		margin: 2rem 0 0;
		font-family: var(--font-ui);
		color: var(--accent);
		font-size: 5rem;
		line-height: 1;
		text-align: center;
	}

	.works-grid {
		width: 100%;
		max-width: 1200px;
		margin: 2.5rem auto 0;
		padding: 0 1rem;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
		align-items: start;
	}

	.work {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}


	.see-more {
		text-align: center;
		margin-top: 1.5rem;
	}

	.date-note {
		align-self: flex-end;
		font-family: 'Redacted Script', cursive;
		font-size: 1.05rem;
		color: var(--font-color);
	}

	@media (max-width: 900px) {
		.works-grid { grid-template-columns: repeat(2, 1fr); }
	}
	@media (max-width: 520px) {
		.works-grid { grid-template-columns: 1fr; }
	}


	@media (max-width: 768px) {
		main {
			gap: 2rem;
		}
		.timeline-wrap {
			margin-top: 2rem;
		}
		h1 {
			line-height: 1;
			font-size: 4rem;
			text-wrap: wrap;
			text-align: center;
		}
		.works-title {
			font-size: 4rem;
		}
		.cta span {
			display: none;
		}
		.cta .cta-links {
			display: block;
			margin: 0.5rem 0;
		}
	}
</style>
