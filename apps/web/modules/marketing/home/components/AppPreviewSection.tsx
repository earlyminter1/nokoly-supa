import { cn } from "@ui/lib";

const storySnippet =
	"Heute Abend machten sich Elias und seine Freundin Lina gemeinsam mit dem kleinen Stern auf den Weg über den Regenbogenhügel …";

export function AppPreviewSection() {
	return (
		<section
			id="app-preview"
			className="scroll-mt-20 py-16 lg:py-24"
			aria-labelledby="app-preview-heading"
		>
			<div className="container">
				<h2
					id="app-preview-heading"
					className="text-center font-bold text-3xl text-foreground lg:text-4xl"
				>
					Ein Blick in Nokoly
				</h2>
				<p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground text-lg">
					Eine liebevoll gestaltete App für magische und ruhige
					Gutenachtmomente.
				</p>

				{/* Storybook-style card */}
				<div className="mx-auto mt-12 max-w-lg">
					<div
						className={cn(
							"relative overflow-hidden rounded-3xl border-2 border-amber-200/60 bg-gradient-to-b from-amber-50/90 to-orange-50/70 p-8 shadow-xl shadow-amber-900/10",
							"dark:border-amber-500/20 dark:from-amber-950/40 dark:to-orange-950/30",
						)}
					>
						{/* Decorative corner */}
						<div className="absolute right-4 top-4 text-amber-300/60 dark:text-amber-500/30" aria-hidden>
							<svg className="size-8" viewBox="0 0 24 24" fill="currentColor">
								<path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
							</svg>
						</div>
						<div className="mb-4 flex gap-2">
							<span className="size-3 rounded-full bg-amber-400/50" />
							<span className="size-3 rounded-full bg-amber-400/50" />
							<span className="size-3 rounded-full bg-amber-400/50" />
						</div>
						<blockquote className="font-serif text-foreground/95 text-lg leading-relaxed italic">
							{storySnippet}
						</blockquote>
						<p className="mt-5 text-amber-700/80 text-sm dark:text-amber-300/80">
							Beispiel einer personalisierten Geschichte
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
