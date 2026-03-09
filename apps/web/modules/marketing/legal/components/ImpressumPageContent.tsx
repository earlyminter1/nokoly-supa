/**
 * Standalone Impressum content – German only, § 5 DDG.
 */

export function ImpressumPageContent() {
	return (
		<div className="space-y-8 text-foreground/90">
			<section>
				<h2 className="mb-4 font-bold text-2xl">Angaben gemäß § 5 DDG</h2>
				<div className="mb-4 leading-relaxed space-y-2">
					<p className="font-semibold">HYPEZ LTD</p>
					<p className="whitespace-pre-line">
						{`Company number 13259001
71-75 Shelton Street, Covent Garden
London, United Kingdom, WC2H 9JQ`}
					</p>
				</div>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">Vertreten durch</h2>
				<p className="mb-4 leading-relaxed">Ismail Ramadan</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">Kontakt</h2>
				<p className="mb-4 leading-relaxed">
					E-Mail:{" "}
					<a
						href="mailto:team@nokoly.com"
						className="text-primary underline hover:no-underline"
					>
						team@nokoly.com
					</a>
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">
					Datenschutzkontakt / Privacy Office
				</h2>
				<p className="mb-4 leading-relaxed">
					Ismail Ramadan
					<br />
					E-Mail:{" "}
					<a
						href="mailto:team@nokoly.com"
						className="text-primary underline hover:no-underline"
					>
						team@nokoly.com
					</a>
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">Registereintrag</h2>
				<p className="mb-4 leading-relaxed">
					Eingetragen in England und Wales
					<br />
					Company number: 13259001
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">Verbraucherstreitbeilegung</h2>
				<p className="mb-4 leading-relaxed">
					Wir sind nicht verpflichtet und nicht bereit, an
					Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
					teilzunehmen.
				</p>
			</section>
		</div>
	);
}
