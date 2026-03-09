import { StoreButtons } from "@marketing/home/components/StoreButtons";

export function FinalCtaSection() {
	return (
		<section
			id="download"
			className="scroll-mt-20 py-16 lg:py-24"
			aria-labelledby="final-cta-heading"
		>
			<div className="container relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/15 via-violet-500/10 to-primary/15 px-6 py-16 shadow-inner dark:from-primary/20 dark:via-violet-500/15 dark:to-primary/20 lg:px-12 lg:py-20">
				<div className="relative text-center">
					<h2
						id="final-cta-heading"
						className="mx-auto max-w-2xl font-bold text-3xl text-foreground lg:text-4xl"
					>
						Mach die Schlafenszeit persönlicher und ruhiger
					</h2>
					<p className="mx-auto mt-4 max-w-lg text-muted-foreground text-lg">
						Lade Nokoly herunter und entdecke personalisierte
						Gutenachtgeschichten für Kinder.
					</p>
					<StoreButtons className="mt-8" />
				</div>
			</div>
		</section>
	);
}
