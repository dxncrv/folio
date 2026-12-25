<script lang="ts">
	import Socials from './socials.svelte';
</script>

<footer class="contact">
	<div class="brand">
		<button class="logo" onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Aash</button>
		<p class="tagline">Would love to collaborate with you! <a class="mail" href="mailto:hello@dxncrv.com">E-mail me</a> :)</p>
		<hr class="rule" />
		<Socials />
	</div>
	<nav class="sitemap">
		<a href="/">Home</a>
		<a href="/about">About</a>
		<a href="/projects">Projects</a>
		<a href="/about#resume">Resume</a>
		<a href="/about#papers">Publications</a>
	</nav>
</footer>

<style>
	/* Flipped footer: light on a dark site, dark on a light site. */
	.contact {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 2rem;
		width: 100%;
		max-width: 800px;
		margin: 2rem auto 0;
		padding: 2rem;
		border-radius: 1rem;
		background: hsl(0, 0%, 90%);
		color: hsl(220, 9%, 10%);
	}

	:global([data-theme='light']) .contact {
		background: hsl(220, 9%, 13%);
		color: hsl(0, 0%, 90%);
	}


	.brand {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.5rem;
		width: fit-content;
	}

	/* font + accent from the opposite theme so the strip reads inverted */
	.logo {
		font-family: 'Averia Serif Libre', serif;
		font-weight: 700;
		font-size: 3rem;
		line-height: 1;
		color: hsl(200, 100%, 40%);
		user-select: none;
		margin-top: -0.5rem;
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
		transition: transform 0.2s;
	}
	.logo:hover {
		transform: translateY(-2px);
	}
	:global([data-theme='light']) .logo {
		font-family: 'Averia Libre', sans-serif;
		color: hsl(140, 84%, 80%);
	}
	:global([data-theme='light']) .tagline {
		font-family: 'Averia Libre', sans-serif;
	}


	.tagline {
		margin: 0;
		font-family: 'Averia Serif Libre', serif;
		font-size: 1rem;
		color: inherit;
		opacity: 0.75;
	}
	.rule {
		width: 100%;
		border: none;
		border-top: 1px solid currentColor;
		opacity: 0.25;
		margin: 0.25rem 0;
	}
	.tagline .mail {
		color: inherit;
		text-decoration: none;
		border-bottom: 1px solid currentColor;
		opacity: 0.85;
		transition: opacity 0.2s;
	}
	.tagline .mail:hover {
		opacity: 1;
	}

	.sitemap {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		text-align: right;
	}
	.sitemap a {
		/* opposite theme's UI font, matching the flipped strip */
		font-family: 'Averia Serif Libre', serif;
		font-size: 1rem;
		color: inherit;
		text-decoration: none;
		opacity: 0.75;
		transition: opacity 0.2s;
	}
	.sitemap a:hover {
		opacity: 1;
	}
	:global([data-theme='light']) .sitemap a {
		font-family: 'Averia Libre', sans-serif;
	}

	/* Force social icons to inherit the flipped colour. */
	.brand :global(.socials) {
		color: inherit;
		margin: 0;
	}
	.brand :global(.socials a) {
		color: hsl(215, 59%, 40%);
	}
	:global([data-theme='light']) .brand :global(.socials a) {
		color: hsl(180, 59%, 40%);
	}
	.brand :global(.socials a:hover) {
		color: hsl(200, 100%, 40%);
	}
	:global([data-theme='light']) .brand :global(.socials a:hover) {
		color: hsl(140, 84%, 80%);
	}

	@media (max-width: 768px) {
		.contact {
			grid-template-columns: 1fr;
			justify-items: center;
			gap: 1.5rem;
			padding: 2rem 1rem;
			border-radius: 0;
			margin-bottom: -4rem;
			text-align: center;
		}
		.brand {
			align-items: center;
			width: 100%;
			text-align: center;
		}
		.logo {
			font-size: 2.5rem;
		}
		.sitemap {
			flex-direction: row;
			flex-wrap: wrap;
			justify-content: center;
			gap: 0.5rem 1.25rem;
			max-width: 260px;
			margin: 0 auto;
			text-align: center;
		}
	}
</style>