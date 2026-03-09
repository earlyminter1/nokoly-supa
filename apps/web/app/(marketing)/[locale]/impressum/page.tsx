import { ImpressumPageContent } from "@marketing/legal/components/ImpressumPageContent";
import { setRequestLocale } from "next-intl/server";

export const metadata = {
	title: "Impressum",
	description:
		"Impressum von Nokoly – Angaben gemäß § 5 DDG. Hypez Ltd, London.",
};

export default async function ImpressumPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="container max-w-3xl pt-32 pb-24">
			<h1 className="mb-12 text-center font-bold text-4xl">Impressum</h1>
			<div className="prose dark:prose-invert mx-auto max-w-2xl">
				<ImpressumPageContent />
			</div>
		</div>
	);
}
