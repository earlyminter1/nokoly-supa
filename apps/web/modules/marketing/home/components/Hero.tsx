import { StoreButtons } from "@marketing/home/components/StoreButtons";
import Image from "next/image";

export function Hero() {
	return (
		<section
			id="hero"
			className="relative min-h-[70vh] max-w-full overflow-x-hidden scroll-mt-20 md:min-h-screen md:h-screen"
		>
			{/* Background: full width edge-to-edge */}
			<Image
				src="/images/hero-mobile.webp"
				alt=""
				fill
				className="object-cover object-center md:hidden"
				priority
				quality={90}
				sizes="100vw"
				aria-hidden
			/>
			<Image
				src="/images/hero2app.webp"
				alt=""
				fill
				className="hidden object-cover object-center md:block"
				priority
				quality={90}
				sizes="100vw"
				aria-hidden
			/>
			{/* Text and CTAs only in upper half (starry sky); lower half left clear for mascots */}
			<div className="absolute inset-x-0 top-0 z-10 flex h-[50vh] min-h-[280px] flex-col items-center justify-center px-6 pt-24 text-center md:h-[52vh] md:min-h-[320px] md:px-10 md:pt-28">
				<div className="container flex max-w-2xl flex-col items-center gap-6">
					<h1 className="text-balance font-bold leading-tight tracking-tight text-white text-2xl md:text-4xl lg:text-5xl [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.4))_drop-shadow(0_2px_8px_rgba(0,0,0,0.35))_drop-shadow(0_0_20px_rgba(0,0,0,0.2))]">
						Personalisierte Geschichten für Kinder
					</h1>
					<p className="max-w-md text-white/95 text-base leading-relaxed md:text-lg [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.45))_drop-shadow(0_2px_6px_rgba(0,0,0,0.3))_drop-shadow(0_0_12px_rgba(0,0,0,0.15))]">
						Mit dem Namen deines Kindes – für ruhigere Abende.
					</p>
					<StoreButtons className="mt-2" />
				</div>
			</div>
		</section>
	);
}
