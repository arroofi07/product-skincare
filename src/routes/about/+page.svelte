<script lang="ts">
	import { companyInfo } from '$lib/data/mock';
	import { ShieldCheck, Leaf, Heart } from 'lucide-svelte';
</script>

<div class="bg-gradient-to-b from-secondary/50 to-background pt-24 pb-16">
	<div class="container mx-auto px-4">
		<div class="mx-auto max-w-3xl space-y-6 text-center">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
			>
				<Heart class="h-4 w-4" /> Cerita Kami
			</div>
			<h1 class="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
				Berawal dari Kepedulian terhadap <span
					class="bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent"
					>Kesehatan Kulit</span
				>
			</h1>
			<p class="text-lg leading-relaxed text-muted-foreground">
				{companyInfo.name} didirikan dengan visi sederhana: menghadirkan produk perawatan kulit yang aman,
				efektif, dan terjangkau untuk wanita Indonesia tanpa mengorbankan kualitas bahan baku.
			</p>
		</div>
	</div>
</div>

<section class="py-16">
	<div class="container mx-auto px-4">
		<div class="grid items-center gap-12 md:grid-cols-2">
			<div class="relative aspect-square overflow-hidden rounded-3xl shadow-xl md:aspect-[4/3]">
				<img
					src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop"
					alt="Proses Pembuatan Glow & Heal"
					class="h-full w-full object-cover"
				/>
				<div class="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
			</div>

			<div class="space-y-8">
				<div>
					<h2 class="mb-4 text-3xl font-bold">Misi {companyInfo.name}</h2>
					<p class="leading-relaxed text-muted-foreground">
						Sebagai UMKM lokal yang berkembang, kami berkomitmen untuk memanfaatkan sumber daya alam
						Indonesia. Setiap tetes produk kami diformulasikan dari ratusan uji coba untuk
						memastikan keamanan dan hasil yang nyata.
					</p>
				</div>

				<div class="grid gap-6">
					<div class="flex items-start gap-4">
						<div
							class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary"
						>
							<Leaf class="h-6 w-6" />
						</div>
						<div>
							<h3 class="mb-1 text-lg font-bold">Sustainable & Organik</h3>
							<p class="text-sm text-muted-foreground">
								Kami bekerja sama dengan petani lokal untuk mendapatkan bahan baku organik segar
								langsung dari alam.
							</p>
						</div>
					</div>

					<div class="flex items-start gap-4">
						<div
							class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary"
						>
							<ShieldCheck class="h-6 w-6" />
						</div>
						<div>
							<h3 class="mb-1 text-lg font-bold">Keamanan Terjamin</h3>
							<p class="text-sm text-muted-foreground">
								Pabrik kami bersertifikat CPKB dan seluruh produk telah mendapatkan izin operasional
								BPOM.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
