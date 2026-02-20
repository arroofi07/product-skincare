<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/logo.png';
	import Navbar from '$lib/components/blocks/Navbar.svelte';
	import Footer from '$lib/components/blocks/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Glow & Heal - Kecantikan Alami untuk Kulit Sehatmu</title>
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Navbar />

	<main class="relative flex-1">
		{@render children()}
	</main>

	<Footer />
</div>
