import { AboutNokolySection } from "@marketing/home/components/AboutNokolySection";
import { BenefitsSection } from "@marketing/home/components/BenefitsSection";
import { FinalCtaSection } from "@marketing/home/components/FinalCtaSection";
import { Hero } from "@marketing/home/components/Hero";
import { HowItWorksSection } from "@marketing/home/components/HowItWorksSection";
import { setRequestLocale } from "next-intl/server";

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<>
			<Hero />
			<HowItWorksSection />
			<BenefitsSection />
			<AboutNokolySection />
			<FinalCtaSection />
		</>
	);
}
