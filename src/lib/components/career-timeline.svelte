<script lang="ts" module>
	type Entry = {
		period: string;
		role: string;
		org: string;
		orgSub?: string;
		live?: string;
		linkText?: string;
		where: string;
		note: string;
	};

	const entries: Entry[] = [
		{
			period: 'Mar 2017 – Sep 2020',
			role: 'Visual Designer & Technician',
			org: "Vyom's Studio",
			where: 'Ahmedabad, IN',
			note: 'Designed and developed forms for organic sculptural installations; produced renders, fabrication-ready 3D files, and product infographics.'
		},
		{
			period: 'Feb 2021 – Aug 2021',
			role: 'Scrum Master & Developer',
			org: 'Justice Institute of British Columbia',
			live: 'https://firesim.jibc.ca',
			where: 'Vancouver, BC',
			note: 'Ran design sprints and delivery for a team of seven on FlashoVR, a fire-investigation training simulator for JIBC cadets.'
		},
		{
			period: 'Oct 2021 – Jun 2022',
			role: 'Digital Assets Coordinator',
			org: 'Vancouver Art Gallery',
			where: 'Vancouver, BC',
			live: 'https://imitationgameexhibition.cargo.site/',
			linkText: 'exhibition site',
			note: 'Digital publication for The Imitation Game exhibition: 71 web-optimised videos within a 40 MB budget, text-to-speech on every page, documented asset-library workflow.'
		},
		{
			period: 'May 2023 – Oct 2026',
			role: 'UX/UI Designer & Full-Stack Engineer',
			org: 'University of British Columbia',
			orgSub: 'The Contraception & Abortion Research Team',
			live: 'https://caps.sogc.org',
			where: 'Vancouver, BC',
			note: 'Led design and build of a Health Canada funded medication abortion access platform from sitemaps, design system to a full rewrite into a lean statically hosted bilingual Sveltekit frontend with headless WordPress for CMS. Authored the spec, provided direction on graphics and hosting assistance.'
		},
		{
			period: 'Jun 2023 – Aug 2026',
			role: 'Software Engineer (Contract)',
			org: 'University of British Columbia',
			orgSub: 'ALIVE Research Lab',
			where: 'Vancouver, BC',
			note: 'Built and distributed the lab\'s game-based agency research app to a fleet of 33 iPads deployed in summer camps. Led development of the codebase and distribution pipeline, and mentored a capstone student team. Unity C# client with Qualtrics survey integration and a Django backend for data collection.'
		},
		{
			period: 'Jul 2025 – Present',
			role: 'Full-Stack Engineer (Contract)',
			org: 'HeartLife Foundation',
			live: 'https://heartlife.com',
			where: 'Vancouver, BC',
			note: 'Built and shipped the foundation’s platform, from a degraded WordPress backend to a reactive multilingual SvelteKit frontend and an admin dashboard in production. Worked directly with founders, collaborating agencies and campaign teams on analytics, spam hardening, and survey QA.'
		}
	].reverse(); // newest first
</script>

<script lang="ts">
	let visible = $state(3);
	let railTop = $state(0);
	let railBottom = $state(0);
	let measured = $state(false);

	const shown = $derived(entries.slice(0, visible));

	// Health-check each live link; color the link by status.
	let linkStates = $state<Record<string, 'live' | 'dead'>>({});
	$effect(() => {
		const ac = new AbortController();
		for (const e of entries) {
			if (!e.live) continue;
			const url = e.live;
			fetch(`/api/link-status?url=${encodeURIComponent(url)}`, { signal: ac.signal })
				.then((r) => r.json())
				.then((d) => { linkStates = { ...linkStates, [url]: d.ok ? 'live' : 'dead' }; })
				.catch(() => { linkStates = { ...linkStates, [url]: 'dead' }; });
		}
		return () => ac.abort();
	});

	// Rail spans first→last dot. RO fires once on observe and on every size
	// change (fonts, reflow, viewport), so no rAF/resize-listener needed.
	function railSync(el: HTMLElement) {
		const measure = () => {
			const base = el.getBoundingClientRect();
			const dots = el.querySelectorAll('.dot');
			if (!dots.length) return;
			const first = dots[0].getBoundingClientRect();
			const last = dots[dots.length - 1].getBoundingClientRect();
			railTop = first.top + first.height / 2 - base.top;
			railBottom = base.bottom - (last.top + last.height / 2);
			measured = true;
		};
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}
</script>

<div class="timeline" {@attach railSync} style={measured ? `--rail-top:${railTop}px; --rail-bottom:${railBottom}px` : ''}>
	<span class="status-rail" aria-hidden="true"></span>
	<span class="status-label">Us next? 🫶</span>
	{#each shown as e, i (e.org + (e.orgSub ?? ''))}
		{@const liveUrl = e.live ? e.live.replace(/^https?:\/\//, '') : ''}
		<article class="entry" class:current={i === 0}>
			<div class="orgcell">
				<p class="org">{e.org}{#if e.orgSub}<span class="org-sub">{e.orgSub}</span>{/if}</p>
				<div class="meta">
					<p class="period">{e.period}</p>
					<p class="where">{e.where}</p>
				</div>
			</div>
			<div class="rolecell">
				<span class="dot" aria-hidden="true"></span>
				<h3>{e.role}</h3>
			</div>
			<p class="note">{e.note}</p>
			{#if e.live}
				<span class="live">
					<a href={e.live} target="_blank" rel="noopener noreferrer" class:dead={linkStates[e.live] === 'dead'} class:checking={linkStates[e.live] !== 'live' && linkStates[e.live] !== 'dead'}>
						<span class="live-text">{e.linkText ?? liveUrl}</span>
						<iconify-icon icon={linkStates[e.live] === 'dead' ? 'line-md:close-circle' : 'line-md:external-link'} width="20" height="20" aria-hidden="true"></iconify-icon>
					</a>
				</span>
			{/if}
		</article>
	{/each}
	{#if visible < entries.length}
		<button class="primary load-more" onclick={() => (visible = Math.min(visible + 3, entries.length))}>
			More
		</button>
	{/if}
</div>

<style>
	.timeline {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
		/* room above the first entry: label + 2.5rem breathing room */
		padding-top: 5.5rem;
		/* rail x-position: org column width + half the column gap */
		--rail-x: 16.375rem;
	}
	/* status: rail rises from the top dot, curves right, runs to the centered label */
	.status-rail {
		position: absolute;
		left: var(--rail-x);
		top: 1.95rem;
		bottom: calc(100% - var(--rail-top, 0px));
		width: calc(50% - var(--rail-x));
		border-left: 2px dashed var(--font-dim);
		border-top: 2px dashed var(--font-dim);
		border-top-left-radius: 1.25rem;
	}
	/* mirrors the top-left menu pill (header.svelte menu > a) */
	.status-label {
		position: absolute;
		top: 0.85rem;
		left: 50%;
		transform: translateX(-50%);
		font-family: var(--font-ui);
		color: var(--contrast);
		background: var(--bg);
		padding: 0.35rem 1rem;
		border-radius: 0.75rem;
	}
	/* rail runs between the org column and the content column;
	   unmeasured fallback collapses to zero height so nothing flashes pre-paint */
	.timeline::before {
		content: '';
		position: absolute;
		left: var(--rail-x);
		top: var(--rail-top, 50%);
		bottom: var(--rail-bottom, 50%);
		width: 2px;
		background: var(--font-dim);
	}
	/* org column sits inside the container, between the rail and the text */
	.entry {
		position: relative;
		display: grid;
		grid-template-columns: 15rem 1fr;
		column-gap: 2.75rem;
		row-gap: 0.5rem;
	}

	/* org column stacks org name over a code-styled period chip */
	.orgcell {
		grid-column: 1;
		grid-row: 1 / span 2;
		align-self: start;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}
	.meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.4rem;
		/* row-gap plus the note's half-leading so the chip top meets the text top */
		margin-top: 0.7rem;
	}
	.org {
		font-family: var(--font-read);
		font-size: 0.95rem;
		color: var(--contrast);
		margin: 0;
		text-align: right;
		background: transparent;
		padding: 0;
	}
	.org-sub {
		display: block;
		margin-top: 0.2rem;
		font-size: 0.8rem;
		color: var(--font-color);
	}
	.period {
		display: inline-flex;
		align-items: center;
		margin: 0;
		font-family: 'Fira Code', Consolas, monospace;
		font-size: 0.75rem;
		color: var(--accent);
		background: var(--bg);
		border: 1px solid var(--font-dim);
		border-radius: 0.25rem;
		padding: 0.15rem 0.45rem;
	}
	.where {
		margin: 0;
		/* matches the duration chip's font size, kept dim */
		font-family: var(--font-read);
		font-size: 0.75rem;
		color: var(--font-color);
	}
	.rolecell {
		grid-column: 2;
		grid-row: 1;
		align-self: start;
		position: relative;
	}
	/* dot rides the rail, vertically centered on the role/org row */
	.dot {
		position: absolute;
		/* centers the dot on the rail: rail center minus rolecell origin */
		left: calc(-1.375rem - 3px);
		top: 50%;
		transform: translateY(-50%);
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--font-dim);
	}
	.entry.current .dot {
		background: var(--accent);
	}
	h3 {
		margin: 0;
		font-family: var(--font-ui);
		font-size: 1.1rem;
		color: var(--contrast);
	}
	.note {
		grid-column: 2;
		grid-row: 2;
		font-family: var(--font-read);
		line-height: calc(var(--line-height) * 1.7);
		color: var(--contrast);
		margin: 0;
		background: transparent;
		padding: 0;
	}
	/* keep the corner link clear of long role titles */
	.entry:has(.live) h3 {
		padding-right: 2.5rem;
	}
	.live {
		position: absolute;
		top: 0.125rem;
		right: 0;
		margin: 0;
		font-family: var(--font-ui);
		font-size: 0.85rem;
		color: var(--outline);
	}
	.live a {
		display: inline-flex;
		align-items: center;
		height: calc(1.1rem * var(--line-height));
		color: var(--accent-dim);
		text-decoration: none;
		transition: color 0.2s ease;
	}
	.live a:hover {
		color: var(--accent);
		opacity: 0.8;
	}
	.live a.dead,
	.live a.dead iconify-icon,
	.live a.dead .live-text {
		color: #ff6b6b;
	}
	.live a.checking {
		color: var(--contrast);
		animation: tl-pulse 1.2s ease-in-out infinite;
	}
	.live a.checking .live-text {
		color: var(--contrast);
	}
	@keyframes tl-pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.4; }
	}
	.live-text {
		display: inline-block;
		max-width: 0;
		opacity: 0;
		margin-right: 0;
		overflow: hidden;
		white-space: nowrap;
		vertical-align: middle;
		color: var(--hyperlink);
		transition: max-width 0.25s ease, opacity 0.2s ease, margin-right 0.25s ease;
	}
	@media (hover: hover) {
		.entry:hover .live-text,
		.live a:focus-visible .live-text {
			max-width: 14rem;
			opacity: 1;
			margin-right: 0.45rem;
		}
	}
	.live a iconify-icon {
		background: var(--bg);
		border-radius: 0.75rem;
		padding: 0.3rem;
		color: var(--hyperlink);
	}
	@media (hover: none) {
		.live a iconify-icon {
			padding: 0.75rem;
		}
	}
	.load-more {
		align-self: center;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}
	/* narrow screens: no room left of the rail, stack everything */
	@media (max-width: 832px) {
		.entry {
			display: flex;
			flex-direction: column;
			padding-left: 1.5rem;
		}
		/* stacked mode: rail hugs the container edge, dot sits on it */
		.timeline::before {
			left: 0;
		}
		.status-rail {
			left: 0;
			width: 50%;
		}
		.dot {
			left: calc(-1.5rem - 3px);
		}
		/* role leads on narrow screens */
		.rolecell {
			order: -1;
			margin-bottom: 0.5rem;
		}
		.orgcell {
			align-items: flex-start;
		}
		/* phone: org leads, period + location inline beneath it */
		.meta {
			flex-direction: row;
			align-items: baseline;
			gap: 0.75rem;
			margin-top: 0.5rem;
		}
		.org {
			text-align: left;
		}
		.note {
			order: 1;
			margin-top: 0.5rem;
		}
	}
</style>