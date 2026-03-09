import {
	Card,
	CardContent,
	CardHeader,
} from "@ui/components/card";
import { cn } from "@ui/lib";
import { BookHeartIcon, HeartIcon, SparklesIcon } from "lucide-react";

const benefits = [
	{
		id: "benefit-1",
		title: "Ruhigere Abende",
		text: "Beruhigende Geschichten für entspanntere Schlafenszeiten.",
		icon: SparklesIcon,
		accent: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
		cardTint: "ring-amber-400/10",
		cardBg: "bg-gradient-to-br from-slate-800 to-amber-950/20",
		hoverGlow:
			"hover:ring-amber-400/25 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_32px_-4px_rgba(251,191,36,0.15)]",
	},
	{
		id: "benefit-2",
		title: "Persönliche Storys",
		text: "Dein Kind wird selbst Teil der Geschichte.",
		icon: BookHeartIcon,
		accent: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
		cardTint: "ring-rose-400/10",
		cardBg: "bg-gradient-to-br from-slate-800 to-rose-950/20",
		hoverGlow:
			"hover:ring-rose-400/25 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_32px_-4px_rgba(251,113,133,0.15)]",
	},
	{
		id: "benefit-3",
		title: "Mehr Nähe",
		text: "Gemeinsame Geschichten schaffen ruhige Momente voller Vertrauen und Geborgenheit.",
		icon: HeartIcon,
		accent: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
		cardTint: "ring-violet-400/10",
		cardBg: "bg-gradient-to-br from-slate-800 to-violet-950/20",
		hoverGlow:
			"hover:ring-violet-400/25 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_32px_-4px_rgba(167,139,250,0.15)]",
	},
] as const;

export function BenefitsSection() {
	return (
		<section
			id="benefits"
			className="scroll-mt-20 py-16 lg:py-24"
			aria-labelledby="benefits-heading"
		>
			<div className="relative overflow-hidden rounded-t-3xl py-16 lg:py-24">
				{/* Dark Nokoly-style background with soft blue/purple atmosphere */}
				<div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950" />
				<div className="pointer-events-none absolute -left-32 top-0 size-80 rounded-full bg-violet-500/15 blur-[100px]" />
				<div className="pointer-events-none absolute -right-32 top-1/3 size-96 rounded-full bg-blue-500/10 blur-[120px]" />
				<div className="pointer-events-none absolute bottom-0 left-1/2 size-64 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[80px]" />

				<div className="container relative px-4">
					{/* Eyebrow */}
					<p className="text-center text-sm font-medium uppercase tracking-widest text-white/60">
						Vorteile
					</p>
					<h2
						id="benefits-heading"
						className="mx-auto mt-3 max-w-2xl text-center font-semibold text-3xl tracking-tight text-white lg:text-4xl"
					>
						Warum Familien Nokoly lieben
					</h2>
					<p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-white/70 lg:text-lg">
						Personalisierte Gutenachtgeschichten für ruhigere Abende, mehr Nähe
						und schöne Einschlafmomente.
					</p>

					<div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-8 lg:mt-12">
						{benefits.map((benefit) => (
							<Card
								key={benefit.id}
								className={cn(
									"overflow-hidden rounded-3xl border border-white/15 text-center ring-1 backdrop-blur-sm",
									benefit.cardBg,
									"shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
									"transition-all duration-300 ease-out",
									"hover:-translate-y-1.5 hover:border-white/25 hover:bg-slate-800/95",
									benefit.cardTint,
									benefit.hoverGlow,
								)}
							>
								<CardHeader className="pb-3 pt-10 sm:pt-12 lg:pt-14">
									<div
										className={cn(
											"mx-auto flex size-16 items-center justify-center rounded-2xl lg:size-20",
											benefit.accent,
										)}
										aria-hidden
									>
										<benefit.icon className="size-8 lg:size-10" />
									</div>
								</CardHeader>
								<CardContent className="space-y-4 px-6 pb-10 pt-0 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14 lg:space-y-5">
									<h3 className="font-semibold text-white text-lg sm:text-xl lg:text-2xl">
										{benefit.title}
									</h3>
									<p className="text-white/75 text-sm leading-relaxed sm:text-base lg:leading-relaxed">
										{benefit.text}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
