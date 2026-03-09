import { localeRedirect } from "@i18n/routing";
import {
	getActivePathFromUrlParam,
	getLocalizedDocumentWithFallback,
} from "@shared/lib/content";
import { allLegalPages } from "content-collections";
import { getLocale } from "next-intl/server";
import { LegalMarkdown } from "@marketing/legal/components/LegalMarkdown";

type Params = {
	path: string;
	locale: string;
};

export async function generateMetadata(props: {
	params: Promise<Params>;
}) {
	const params = await props.params;

	const { path } = params;

	const locale = await getLocale();
	const activePath = getActivePathFromUrlParam(path);
	const page = getLocalizedDocumentWithFallback(
		allLegalPages,
		activePath,
		locale,
	);

	return {
		title: page?.title,
		openGraph: {
			title: page?.title,
		},
	};
}

export default async function BlogPostPage(props: {
	params: Promise<Params>;
}) {
	const params = await props.params;

	const { path } = params;

	const locale = await getLocale();
	const activePath = getActivePathFromUrlParam(path);
	const page = getLocalizedDocumentWithFallback(
		allLegalPages,
		activePath,
		locale,
	);

	if (!page) {
		localeRedirect({ href: "/", locale });
	}

	const { title, content } = page;
	const markdown = typeof content === "string" ? content : "";

	return (
		<div className="container max-w-6xl pt-32 pb-24">
			<div className="mx-auto mb-12 max-w-2xl">
				<h1 className="text-center font-bold text-4xl">{title}</h1>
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
