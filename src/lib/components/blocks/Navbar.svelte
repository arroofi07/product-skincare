<script lang="ts">
	import { companyInfo } from '$lib/data/mock';
	import { Button } from '$lib/components/ui/button';
	import { Sheet, SheetContent, SheetTrigger } from '$lib/components/ui/sheet';
	import { Menu, Sparkles } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import logo from '$lib/assets/logo.png';

	let scrolled = $state(false);

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 20;
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});

	const links = [
		{ name: 'Beranda', href: '/' },
		{ name: 'Produk', href: '/#produk' },
		{ name: 'Tentang Kami', href: '/about' },
		{ name: 'Kontak', href: '/#kontak' }
	];
</script>

<header
	class="fixed top-0 right-0 left-0 z-50 transition-all duration-300 {scrolled
		? 'border-b border-border/50 bg-background/80 py-3 shadow-sm backdrop-blur-md'
		: 'bg-transparent py-5'}"
>
	<div class="container mx-auto flex items-center justify-between px-4">
		<!-- Logo -->
		<a href="/" class="group flex items-center gap-2">
			<img
				src={logo}
				alt="Glow & Heal Logo"
				class="h-16 w-auto object-contain transition-transform group-hover:scale-105"
			/>
		</a>

		<!-- Desktop Nav -->
		<nav class="hidden items-center gap-8 md:flex">
			{#each links as link}
				<a
					href={link.href}
					class="relative py-1 text-sm font-medium text-muted-foreground transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:text-primary hover:after:w-full"
				>
					{link.name}
				</a>
			{/each}
		</nav>

		<!-- Desktop CTA & Mobile Menu -->
		<div class="flex items-center gap-4">
			<Button
				class="hidden rounded-full px-6 shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg md:inline-flex"
				href={companyInfo.socials.whatsapp}
				target="_blank"
			>
				Konsultasi Gratis
			</Button>

			<!-- Mobile Sheet -->
			<div class="md:hidden">
				<Sheet>
					<SheetTrigger>
						<Button variant="ghost" size="icon" class="rounded-full">
							<Menu class="h-5 w-5" />
						</Button>
					</SheetTrigger>
					<SheetContent side="right" class="w-[300px] sm:w-[400px]">
						<div class="mt-4 mb-8 flex items-center gap-2">
							<img
								src="/images/logo.png"
								alt="Glow & Heal Logo"
								class="h-10 w-auto object-contain"
							/>
						</div>
						<nav class="flex flex-col gap-4">
							{#each links as link}
								<a
									href={link.href}
									class="border-b border-border/50 py-2 text-lg font-medium text-foreground transition-colors hover:text-primary"
								>
									{link.name}
								</a>
							{/each}
							<Button
								class="mt-4 w-full rounded-full"
								href={companyInfo.socials.whatsapp}
								target="_blank"
							>
								Konsultasi Gratis
							</Button>
						</nav>
					</SheetContent>
				</Sheet>
			</div>
		</div>
	</div>
</header>
