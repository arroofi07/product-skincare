<script lang="ts">
	import { companyInfo, products } from '$lib/data/mock';
	import { Instagram, MapPin, Mail, Phone, Heart } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
</script>

<footer class="border-t border-border bg-sidebar pt-16 pb-8 text-sidebar-foreground">
	<div class="container mx-auto px-4">
		<div class="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
			<!-- Brand & About -->
			<div class="space-y-4">
				<img
					src="/images/logo.png"
					alt="Glow & Heal Logo"
					class="h-12 w-auto object-contain"
					filter="brightness(0) invert(1)"
				/>
				<p class="text-sm leading-relaxed text-muted-foreground">
					{companyInfo.description}
				</p>
				<div class="flex gap-4 pt-2">
					<Button
						variant="outline"
						size="icon"
						class="rounded-full transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
						href={companyInfo.socials.instagram}
						target="_blank"
					>
						<Instagram class="h-4 w-4" />
					</Button>
					<Button
						variant="outline"
						size="icon"
						class="rounded-full transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
						href={companyInfo.socials.tiktok}
						target="_blank"
					>
						<svg
							class="h-4 w-4"
							viewBox="0 0 24 24"
							fill="currentColor"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.68a6.34 6.34 0 0 0 6.27 6.36 6.34 6.34 0 0 0 6.25-6.36V7.95a8.16 8.16 0 0 0 4.77 1.52V6.1a4.84 4.84 0 0 1-2.7-.93z"
							/>
						</svg>
					</Button>
				</div>
			</div>

			<!-- Quick Links -->
			<div class="space-y-4">
				<h4 class="font-semibold">Tautan Cepat</h4>
				<ul class="space-y-2 text-sm text-muted-foreground">
					<li><a href="/" class="transition-colors hover:text-primary">Beranda</a></li>
					<li><a href="/about" class="transition-colors hover:text-primary">Tentang Kami</a></li>
					<li>
						<a href="/#produk" class="transition-colors hover:text-primary">Katalog Produk</a>
					</li>
					<li><a href="/#testimoni" class="transition-colors hover:text-primary">Testimoni</a></li>
				</ul>
			</div>

			<!-- Popular Products -->
			<div class="space-y-4">
				<h4 class="font-semibold">Produk Unggulan</h4>
				<ul class="space-y-2 text-sm text-muted-foreground">
					{#each products.slice(0, 3) as product}
						<li>
							<a
								href="/#produk"
								class="flex items-center gap-2 transition-colors hover:text-primary"
							>
								<span class="h-1.5 w-1.5 rounded-full bg-primary/50"></span>
								{product.name}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Contact -->
			<div class="space-y-4">
				<h4 class="font-semibold">Hubungi Kami</h4>
				<ul class="space-y-3 text-sm text-muted-foreground">
					<li class="flex items-start gap-3">
						<MapPin class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
						<span>{companyInfo.address}</span>
					</li>
					<li class="flex items-center gap-3">
						<Phone class="h-4 w-4 shrink-0 text-primary" />
						<span>{companyInfo.phone}</span>
					</li>
					<li class="flex items-center gap-3">
						<Mail class="h-4 w-4 shrink-0 text-primary" />
						<span>{companyInfo.email}</span>
					</li>
				</ul>
			</div>
		</div>

		<!-- Bottom Bar -->
		<div
			class="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row"
		>
			<p>&copy; {new Date().getFullYear()} {companyInfo.name}. Hak Cipta Dilindungi.</p>
			<p class="flex items-center gap-1">
				Dibuat dengan <Heart class="h-3 w-3 fill-destructive text-destructive" /> untuk UMKM Indonesia
			</p>
		</div>
	</div>
</footer>
