import { DatenschutzPageContent } from "@marketing/legal/components/DatenschutzPageContent";
import { setRequestLocale } from "next-intl/server";

export const metadata = {
	title: "Datenschutzerklärung",
	description:
		"Datenschutzerklärung von Nokoly – Informationen zur Verarbeitung deiner Daten.",
};

export default async function DatenschutzPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="container max-w-3xl pt-32 pb-24">
			<h1 className="mb-12 text-center font-bold text-4xl">
				Datenschutzerklärung
			</h1>
			<div className="prose dark:prose-invert mx-auto max-w-2xl">
				<DatenschutzPageContent />
			</div>
		</div>
	);
}
