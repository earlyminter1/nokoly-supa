import { LocaleLink } from "@i18n/routing";
import { cn } from "@ui/lib";

export function Footer() {
	return (
		<footer
			className={cn(
				"container max-w-6xl py-6 text-center text-foreground/60 text-xs",
			)}
		>
			<LocaleLink href="/datenschutz">Datenschutz</LocaleLink>
			<span className="opacity-50"> | </span>
			<LocaleLink href="/agb">AGB</LocaleLink>
			<span className="opacity-50"> | </span>
			<LocaleLink href="/impressum">Impressum</LocaleLink>
		</footer>
	);
}
