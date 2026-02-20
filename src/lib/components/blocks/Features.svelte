<script lang="ts">
	import { features } from '$lib/data/mock';
	import * as Card from '$lib/components/ui/card';
</script>

<section class="bg-background py-24">
	<div class="container mx-auto px-4">
		<div class="mx-auto mb-16 max-w-2xl space-y-4 text-center">
			<h2 class="text-sm font-semibold tracking-wider text-primary uppercase">
				Kenapa Memilih Kami
			</h2>
			<h3 class="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
				Kualitas Premium untuk <br />Perawatan Terbaik Anda
			</h3>
			<p class="text-muted-foreground">
				Kami berkomitmen untuk memberikan produk terbaik dengan standar yang ketat demi kesehatan
				kulit Anda.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
			{#each features as feature, i}
				<Card.Root
					class="group relative flex flex-col items-center overflow-hidden border border-border/50 bg-card p-6 text-center transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
				>
					<!-- Hover background effect -->
					<div
						class="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					></div>

					<div
						class="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
					>
						<svelte:component this={feature.icon} class="h-8 w-8" />
					</div>

					<div class="relative z-10 mb-3">
						<h3 class="text-xl leading-normal font-bold text-foreground">{feature.title}</h3>
					</div>

					<div class="relative z-10 text-sm leading-relaxed text-muted-foreground">
						<p>{feature.description}</p>
					</div>
				</Card.Root>
			{/each}
		</div>
	</div>
</section>
