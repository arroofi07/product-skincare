<script lang="ts">
	import { testimonials } from '$lib/data/mock';
	import * as Card from '$lib/components/ui/card';
	import { Star, Quote } from 'lucide-svelte';
</script>

<section id="testimoni" class="relative overflow-hidden bg-background py-24">
	<!-- Decoration -->
	<div class="absolute top-40 -right-40 z-0 h-96 w-96 rounded-full bg-chart-1/10 blur-3xl"></div>

	<div class="relative z-10 container mx-auto px-4">
		<div class="mx-auto mb-16 max-w-2xl space-y-4 text-center">
			<h2 class="text-sm font-semibold tracking-wider text-primary uppercase">
				Testimoni Pelanggan
			</h2>
			<h3 class="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
				Apa Kata Mereka Tentang Kami?
			</h3>
			<p class="text-muted-foreground">
				Ribuan wanita telah mempercayakan perawatan kulit mereka pada kami.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each testimonials as review}
				<Card.Root
					class="relative border-none bg-card p-8 shadow-md transition-all duration-300 hover:shadow-xl"
				>
					<Quote class="absolute top-6 right-6 h-10 w-10 rotate-12 text-primary/10" />

					<div class="mb-6 flex items-center gap-1">
						{#each Array(review.rating) as _}
							<Star class="h-4 w-4 fill-chart-4 text-chart-4" />
						{/each}
					</div>

					<p class="mb-8 text-lg leading-relaxed text-muted-foreground italic">"{review.text}"</p>

					<div class="mt-auto flex items-center gap-4">
						<div
							class="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-lg font-bold text-primary"
						>
							{review.avatar}
						</div>
						<div>
							<h4 class="font-bold text-foreground">{review.name}</h4>
							<p class="text-sm text-muted-foreground">{review.role}</p>
						</div>
					</div>
				</Card.Root>
			{/each}
		</div>
	</div>
</section>
