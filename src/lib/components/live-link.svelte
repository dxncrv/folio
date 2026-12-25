<script lang="ts">
	import { tidyLink } from '$lib';

	let { link, text }: { link?: string; text?: string } = $props();

	const label = $derived(text ?? tidyLink(link ?? ''));
	let state = $state<'checking' | 'live' | 'dead'>('checking');

	// Health check: pulse while checking, then live (hyperlink) or dead (red).
	$effect(() => {
		if (!link || !label) return;
		const ac = new AbortController();
		fetch(`/api/link-status?url=${encodeURIComponent(link)}`, { signal: ac.signal })
			.then((r) => r.json())
			.then((d) => { state = d.ok ? 'live' : 'dead'; })
			.catch(() => { state = 'dead'; });
		return () => ac.abort();
	});
</script>

{#if link && label}
	<a class="live {state}" href={link} target="_blank" rel="noopener noreferrer">
		{label}
		<iconify-icon icon={state === 'dead' ? 'line-md:close-circle' : 'line-md:external-link-rounded'} width="16" height="16"></iconify-icon>
	</a>
{/if}

<style>
	.live {
		align-self: center;
		margin-inline: auto;
		margin-bottom: 1rem;
		width: fit-content;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		font-family: var(--font-ui);
		font-size: 1rem;
		color: var(--hyperlink);
		text-decoration: none;
	}

	.live:hover {
		color: var(--accent);
	}

	.live iconify-icon {
		display: inline;
		vertical-align: middle;
	}

	.live.checking {
		color: var(--contrast);
		animation: live-pulse 1.2s ease-in-out infinite;
	}

	.live.dead {
		color: #ff6b6b;
	}

	@keyframes live-pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.4; }
	}
</style>