import { AGBPageContent } from "@marketing/legal/components/AGBPageContent";
import { setRequestLocale } from "next-intl/server";

export const metadata = {
	title: "AGB / Nutzungsbedingungen",
	description:
		"Nutzungsbedingungen von Nokoly – Allgemeine Geschäftsbedingungen für die Gutenachtgeschichten-App.",
};

export default async function AGBPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div className="container max-w-3xl pt-32 pb-24">
			<h1 className="mb-12 text-center font-bold text-4xl">
				AGB / Nutzungsbedingungen
			</h1>
			<div className="prose dark:prose-invert mx-auto max-w-2xl">
				<AGBPageContent />
			</div>
		</div>
	);
}
