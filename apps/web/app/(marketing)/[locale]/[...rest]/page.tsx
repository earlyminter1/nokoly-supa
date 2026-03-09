import { LegalMarkdown } from "@marketing/legal/components/LegalMarkdown";
import {
	getActivePathFromUrlParam,
	getLocalizedDocumentWithFallback,
} from "@shared/lib/content";
import { config } from "@repo/config";
import { allLegalPages } from "content-collections";
import { notFound } from "next/navigation";

type Params = {
	rest: string[];
	locale: string;
};

export async function generateMetadata(props: {
	params: Promise<Params>;
}) {
	const params = await props.params;
	const { rest, locale } = params;
	if (locale !== "legal" || !rest?.length) return { title: undefined };

	const activePath = getActivePathFromUrlParam(rest);
	const localeResolved = config.i18n.defaultLocale;
	const page = getLocalizedDocumentWithFallback(
		allLegalPages,
		activePath,
		localeResolved,
	);
	return page ? { title: page.title } : { title: undefined };
}

export default async function CatchAllPage(props: {
	params: Promise<Params>;
}) {
	const params = await props.params;
	const { rest, locale } = params;

	// When i18n uses localePrefix "never", /legal/privacy-policy is matched as [locale]="legal", [...rest]=["privacy-policy"].
	// Render legal page content here so the page shows instead of 404.
	if (locale === "legal" && rest?.length) {
		const activePath = getActivePathFromUrlParam(rest);
		const localeResolved = config.i18n.defaultLocale;
		const page = getLocalizedDocumentWithFallback(
			allLegalPages,
			activePath,
			localeResolved,
		);
		if (page) {
			const { title, content } = page;
			const markdown = typeof content === "string" ? content : "";
			return (
				<div className="container max-w-6xl pt-32 pb-24">
					<div className="mx-auto mb-12 max-w-2xl">
						<h1 className="text-center font-bold text-4xl">
							{title}
						</h1>
					</div>
					<div className="prose dark:prose-invert mx-auto mt-6 max-w-2xl">
						{markdown ? (
							<LegalMarkdown content={markdown} />
						) : (
							<p className="text-foreground/60">Inhalt wird geladen …</p>
						)}
					</div>
				</div>
			);
		}
	}

	notFound();
}
