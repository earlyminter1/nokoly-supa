import { cn } from "@ui/lib";
import Image from "next/image";

interface HowItWorksStepProps {
	imageSrc: string;
	stepNumber: number;
	title: string;
	description: string;
	textPosition: "left" | "right";
}

function HowItWorksStep({
	imageSrc,
	stepNumber,
	title,
	description,
	textPosition,
}: HowItWorksStepProps) {
	return (
		<div className="container px-4 py-6 md:py-8">
			<section
				className="relative min-h-[70vh] w-full overflow-hidden rounded-2xl md:min-h-[75vh]"
				aria-labelledby={`step-${stepNumber}-title`}
			>
				<Image
					src={imageSrc}
					alt=""
					fill
					className="object-cover object-center"
					priority={stepNumber === 1}
					quality={90}
					sizes="(max-width: 1280px) 100vw, 1280px"
					aria-hidden
				/>
				{/* Gradient overlay for readability – stronger on the side where text sits */}
				<div
					className={cn(
						"absolute inset-0",
						textPosition === "left"
							? "bg-gradient-to-r from-black/75 via-black/35 to-transparent"
							: "bg-gradient-to-l from-black/75 via-black/35 to-transparent",
					)}
					aria-hidden
				/>
				<div className="relative z-10 flex min-h-[70vh] items-center px-6 md:min-h-[75vh] md:px-12">
					<div
						className={cn(
							"w-full max-w-lg py-16 md:max-w-xl md:py-20 lg:max-w-2xl lg:py-24",
							textPosition === "left"
								? "mr-auto md:pr-8"
								: "ml-auto md:pl-8",
						)}
					>
						<p className="text-white/80 text-xs font-medium uppercase tracking-widest md:text-sm lg:text-base">
							Schritt {stepNumber}
						</p>
						<h3
							id={`step-${stepNumber}-title`}
							className="mt-3 font-semibold tracking-tight text-white text-2xl md:mt-4 md:text-3xl lg:mt-5 lg:text-4xl xl:text-5xl"
						>
							{title}
						</h3>
						<p className="mt-5 text-[15px] leading-relaxed text-white/90 md:mt-6 md:text-base lg:mt-8 lg:text-lg lg:leading-relaxed">
							{description}
						</p>
					</div>
				</div>
			</section>
		</div>
	);
}

const stepBackgrounds = [
	"/images/step1howitworks.webp",
	"/images/step2howitworks.webp",
	"/images/step3howitworks.webp",
] as const;

const steps = [
	{
		id: "step-1",
		title: "Namen eingeben",
		description:
			"Füge den Namen deines Kindes und weitere vertraute Namen hinzu.",
		textPosition: "left" as const,
	},
	{
		id: "step-2",
		title: "Geschichte erstellen",
		description:
			"Nokoly erstellt eine personalisierte Gutenachtgeschichte für einen besonderen Abend.",
		textPosition: "right" as const,
	},
	{
		id: "step-3",
		title: "Gemeinsam lesen",
		description:
			"Macht die Schlafenszeit zu einem ruhigen Moment voller Fantasie und Nähe.",
		textPosition: "left" as const,
	},
];

export function HowItWorksSection() {
	return (
		<>
			<section
				id="how-it-works"
				className="scroll-mt-20 py-16 lg:py-20"
				aria-labelledby="how-it-works-heading"
			>
				<div className="container text-center">
					<h2
						id="how-it-works-heading"
						className="font-semibold text-3xl tracking-tight text-foreground lg:text-4xl"
					>
						So funktioniert Nokoly
					</h2>
				</div>
			</section>
			{steps.map((step, index) => (
				<HowItWorksStep
					key={step.id}
					imageSrc={stepBackgrounds[index]}
					stepNumber={index + 1}
					title={step.title}
					description={step.description}
					textPosition={step.textPosition}
				/>
			))}
		</>
	);
}
