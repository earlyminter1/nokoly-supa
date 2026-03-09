import { LocaleLink } from "@i18n/routing";
import { Logo } from "@shared/components/Logo";
import { cn } from "@ui/lib";

export function Footer() {
	return (
		<footer
			className={cn(
				"border-t border-white/10 bg-slate-950/50 py-12 text-sm",
				"text-white/70",
			)}
		>
			<div className="container px-4">
				<div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-8">
					{/* Brand */}
					<div className="flex flex-col gap-4">
						<Logo className="h-auto w-[120px] opacity-90" />
						<p className="text-white/50 text-xs">
							© {new Date().getFullYear()} Nokoly – Hypez Ltd
						</p>
					</div>

					{/* Links */}
					<nav
						className="flex flex-wrap gap-x-10 gap-y-6 md:gap-x-12"
						aria-label="Footer"
					>
						<div className="flex flex-col gap-3">
							<span className="text-white/50 text-xs font-medium uppercase tracking-wider">
								Entdecken
							</span>
							<div className="flex flex-col gap-2">
								<a href="/#how-it-works" className="hover:text-white">
									So funktioniert&apos;s
								</a>
								<a href="/#benefits" className="hover:text-white">
									Warum Nokoly
								</a>
								<a href="/#about" className="hover:text-white">
									Über Nokoly
								</a>
								<a href="/#download" className="hover:text-white">
									App herunterladen
								</a>
								<LocaleLink href="/blog" className="block hover:text-white">
									Blog
								</LocaleLink>
							</div>
						</div>
						<div className="flex flex-col gap-3">
							<span className="text-white/50 text-xs font-medium uppercase tracking-wider">
								Rechtliches
							</span>
							<div className="flex flex-col gap-2">
								<LocaleLink
									href="/datenschutz"
									className="block hover:text-white"
								>
									Datenschutz
								</LocaleLink>
								<LocaleLink
									href="/impressum"
									className="block hover:text-white"
								>
									Impressum
								</LocaleLink>
								<LocaleLink
									href="/agb"
									className="block hover:text-white"
								>
									AGB
								</LocaleLink>
							</div>
						</div>
					</nav>
				</div>
			</div>
		</footer>
	);
}
