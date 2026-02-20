import { Sparkles, ShieldCheck, Leaf, HeartHandshake } from 'lucide-svelte';

export const companyInfo = {
	name: 'Glow & Heal',
	tagline: 'Kecantikan Alami untuk Kulit Sehatmu',
	description:
		'Kami percaya bahwa setiap orang berhak memiliki kulit yang sehat dan bercahaya. Produk kami diformulasikan khusus dengan bahan-bahan alami premium untuk merawat kecantikan natural Anda.',
	address: 'Jl. Sudirman No. 123, Jakarta Selatan',
	email: 'hello@glowandheal.com',
	phone: '+62 812-3456-7890',
	socials: {
		instagram: 'https://instagram.com',
		tiktok: 'https://tiktok.com',
		whatsapp: 'https://wa.me/6281234567890'
	}
};

export const features = [
	{
		title: '100% Bahan Alami',
		description:
			'Kami hanya menggunakan ekstrak tumbuhan dan bahan organik pilihan yang aman untuk semua jenis kulit.',
		icon: Leaf
	},
	{
		title: 'Teruji Secara Klinis',
		description:
			'Diformulasikan oleh dermatologist ahli dan telah lulus uji keamanan serta efektivitas.',
		icon: ShieldCheck
	},
	{
		title: 'Bebas Bahan Kimia Keras',
		description:
			'Tanpa Paraben, SLS, atau bahan kimia berbahaya lainnya. Ramah lingkungan dan cruelty-free.',
		icon: Sparkles
	},
	{
		title: 'Hasil Nyata & Cepat',
		description:
			'Rasakan perbedaan pada kulit Anda sejak minggu pertama pemakaian dengan perawatan rutin.',
		icon: HeartHandshake
	}
];

export const products = [
	{
		id: 1,
		name: 'Radiant Glow Serum',
		category: 'Skincare',
		price: 'Rp 149.000',
		description:
			'Serum dengan kandungan Niacinamide 10% dan ekstrak Centella Asiatica untuk mencerahkan dan menyamarkan noda hitam.',
		image:
			'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop'
	},
	{
		id: 2,
		name: 'Botanical Hair Oil',
		category: 'Haircare',
		price: 'Rp 98.000',
		description:
			'Campuran minyak esensial argan, kemiri, dan urang-aring untuk menutrisi rambut kering dan merangsang pertumbuhan.',
		image:
			'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=1000&auto=format&fit=crop'
	},
	{
		id: 3,
		name: 'Hydrating Rose Toner',
		category: 'Skincare',
		price: 'Rp 85.000',
		description:
			'Toner penyegar yang menenangkan kulit dengan ekstrak kelopak mawar asli dan Hyaluronic Acid.',
		image:
			'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop'
	},
	{
		id: 4,
		name: 'Silky Smooth Body Lotion',
		category: 'Bodycare',
		price: 'Rp 120.000',
		description:
			'Lotion bertekstur ringan penuh kelembapan dengan aroma vanilla yang tahan lama sepanjan hari.',
		image:
			'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?q=80&w=1000&auto=format&fit=crop'
	}
];

export const testimonials = [
	{
		id: 1,
		name: 'Siti Rahmawati',
		role: 'Mahasiswi',
		text: 'Semenjak pakai Radiant Glow Serum, bekas jerawatku memudar banget. Plus teksturnya cepat meresap dan gak bikin lengket. Suka banget!',
		rating: 5,
		avatar: 'SR'
	},
	{
		id: 2,
		name: 'Amanda Putri',
		role: 'Pekerja Kantoran',
		text: 'Botanical Hair Oil ini menyelamatkan rambut rontokku akibat sering styling. Wanginya juga super calming kayak di salon mahal.',
		rating: 5,
		avatar: 'AP'
	},
	{
		id: 3,
		name: 'Nabila Huda',
		role: 'Ibu Rumah Tangga',
		text: 'Produk lokal kualitas internasional! Harganya affordable tapi hasilnya nggak main-main. Udah repurchase botol ketiga!',
		rating: 4,
		avatar: 'NH'
	}
];
