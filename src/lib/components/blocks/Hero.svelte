<script lang="ts">
	import { companyInfo } from '$lib/data/mock';
	import { Button } from '$lib/components/ui/button';
	import { ArrowRight } from 'lucide-svelte';
</script>

<section
	class="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/30 pt-20"
>
	<!-- Interactive background blobs -->
	<div
		class="absolute top-20 left-10 h-72 w-72 animate-pulse rounded-full bg-primary/20 opacity-50 blur-3xl"
	></div>
	<div
		class="absolute right-10 bottom-20 h-96 w-96 animate-pulse rounded-full bg-chart-5/20 opacity-50 blur-3xl"
		style="animation-delay: 2s;"
	></div>

	<div class="relative z-10 container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
		<div class="space-y-8 text-center lg:text-left">
			<div
				class="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
			>
				<span class="relative flex h-2 w-2">
					<span
						class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"
					></span>
					<span class="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
				</span>
				Premium Skincare untuk Kulit Asia
			</div>

			<h1
				class="text-5xl leading-[1.1] font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl"
			>
				Kecantikan <span
					class="bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">Alami</span
				> untuk Kulit Sehatmu
			</h1>

			<p class="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl lg:mx-0">
				{companyInfo.description}
			</p>

			<div
				class="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row lg:justify-start"
			>
				<Button size="lg" class="group w-full rounded-full px-8 sm:w-auto" href="#produk">
					Lihat Produk
					<ArrowRight class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
				</Button>
				<Button
					size="lg"
					variant="outline"
					class="w-full rounded-full px-8 sm:w-auto"
					href={companyInfo.socials.whatsapp}
					target="_blank"
				>
					Konsultasi Gratis
				</Button>
			</div>
		</div>

		<!-- Image Showcase -->
		<div class="relative mx-auto w-full max-w-[500px] lg:max-w-none">
			<div class="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
				<img
					src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop"
					alt="Glow and Heal Hero"
					class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
				/>
				<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
				<div class="absolute right-6 bottom-6 left-6">
					<div
						class="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-lg backdrop-blur-md"
					>
						<div class="flex items-center gap-4">
							<div class="flex -space-x-3">
								<img
									src="https://i.pravatar.cc/100?img=1"
									alt="User"
									class="h-10 w-10 rounded-full border-2 border-white/20"
								/>
								<img
									src="https://i.pravatar.cc/100?img=2"
									alt="User"
									class="h-10 w-10 rounded-full border-2 border-white/20"
								/>
								<img
									src="https://i.pravatar.cc/100?img=3"
									alt="User"
									class="h-10 w-10 rounded-full border-2 border-white/20"
								/>
							</div>
							<p class="text-sm font-medium">Dipercaya oleh 10,000+ orang Indonesia</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Decorative Elements -->
			<div
				class="absolute -top-6 -right-6 z-[-1] h-32 w-32 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNFMTE1NzQiLz48L3N2Zz4=')] bg-repeat opacity-20"
			></div>
			<div
				class="absolute -bottom-6 -left-6 z-[-1] h-32 w-32 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNFMTE1NzQiLz48L3N2Zz4=')] bg-repeat opacity-20"
			></div>
		</div>
	</div>
</section>
