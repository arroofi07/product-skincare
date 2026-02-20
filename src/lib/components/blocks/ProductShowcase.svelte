<script lang="ts">
	import { products } from '$lib/data/mock';
	import { Button } from '$lib/components/ui/button';
	import { ShoppingBag, Star } from 'lucide-svelte';
	import * as Carousel from '$lib/components/ui/carousel';
</script>

<section id="produk" class="relative bg-secondary/30 py-24">
	<div class="container mx-auto px-4">
		<div class="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
			<div class="max-w-2xl space-y-4">
				<h2 class="text-sm font-semibold tracking-wider text-primary uppercase">Katalog Produk</h2>
				<h3 class="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
					Solusi Lengkap untuk <br />Kecantikan Anda
				</h3>
			</div>
			<Button variant="outline" class="hidden rounded-full md:inline-flex">
				Lihat Semua Produk
			</Button>
		</div>

		<Carousel.Root class="w-full">
			<Carousel.Content class="-ml-2 md:-ml-4">
				{#each products as product}
					<Carousel.Item class="basis-full pl-2 md:basis-1/2 md:pl-4 lg:basis-1/3 xl:basis-1/4">
						<div
							class="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-xl"
						>
							<!-- Image Container -->
							<div class="relative aspect-square overflow-hidden bg-muted">
								<img
									src={product.image}
									alt={product.name}
									class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
								/>

								<!-- Overlay with Add to Cart -->
								<div
									class="absolute inset-0 flex flex-col justify-end bg-black/40 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
								>
									<Button
										class="w-full translate-y-4 gap-2 rounded-full shadow-lg transition-all duration-300 group-hover:translate-y-0"
									>
										<ShoppingBag class="h-4 w-4" /> Beli Sekarang
									</Button>
								</div>

								<!-- Category Badge -->
								<div
									class="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm"
								>
									{product.category}
								</div>
							</div>

							<!-- Content -->
							<div class="flex flex-grow flex-col p-6">
								<div class="mb-2 flex items-center gap-1">
									{#each Array(5) as _}
										<Star class="h-3.5 w-3.5 fill-chart-4 text-chart-4" />
									{/each}
								</div>
								<h4 class="mb-1 text-lg font-bold">{product.name}</h4>
								<p class="mb-4 line-clamp-2 flex-grow text-sm text-muted-foreground">
									{product.description}
								</p>
								<div class="text-xl font-bold text-primary">{product.price}</div>
							</div>
						</div>
					</Carousel.Item>
				{/each}
			</Carousel.Content>
			<div class="mt-8 flex items-center justify-end gap-2 md:hidden">
				<Carousel.Previous
					class="position-static relative right-0 left-0 h-10 w-10 translate-y-0"
				/>
				<Carousel.Next class="position-static relative right-0 left-0 h-10 w-10 translate-y-0" />
			</div>
			<div class="hidden md:block">
				<Carousel.Previous />
				<Carousel.Next />
			</div>
		</Carousel.Root>

		<div class="mt-8 text-center md:hidden">
			<Button variant="outline" class="w-full rounded-full">Lihat Semua Produk</Button>
		</div>
	</div>
</section>
