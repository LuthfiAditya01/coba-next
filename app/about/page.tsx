import HeaderFooter from "../../template/headerfooter";

export default function AboutPage() {
	return (
		<HeaderFooter>
			<main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16">
				<section className="max-w-2xl space-y-4">
					<p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
						About
					</p>
					<h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
						Tentang proyek ini.
					</h1>
					<p className="text-base leading-7 text-zinc-600 sm:text-lg">
						Halaman ini dipakai untuk memberi contoh struktur navigasi sederhana
						yang memakai layout template yang sama.
					</p>
				</section>
			</main>
		</HeaderFooter>
	);
}
