const YOUTUBE_EMBED_URL =
	"https://www.youtube.com/embed/HxTUEZ7kfrI?si=v6FIs8JUno_0XFQG";

export function AboutNokolySection() {
	return (
		<section
			id="about"
			className="scroll-mt-20 py-16 lg:py-24"
			aria-labelledby="about-heading"
		>
			<div className="container px-4">
				<h2
					id="about-heading"
					className="text-center font-semibold text-3xl tracking-tight text-foreground lg:text-4xl"
				>
					Über Nokoly
				</h2>
				<div className="mx-auto mt-10 max-w-3xl">
					<div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted shadow-lg">
						<iframe
							src={YOUTUBE_EMBED_URL}
							title="YouTube video player"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerPolicy="strict-origin-when-cross-origin"
							allowFullScreen
							className="absolute inset-0 size-full"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
