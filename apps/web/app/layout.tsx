import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";
import "./globals.css";
import "cropperjs/dist/cropper.css";
import { getBaseUrl } from "@repo/utils";

export const viewport: Viewport = {
	themeColor: "#1e3a5f",
};

const appName = "Nokoly";
const titleDefault =
	"Nokoly – Personalisierte Gutenachtgeschichten für Kinder";
const description =
	"Nokoly erstellt personalisierte Gutenachtgeschichten mit dem Namen deines Kindes und seiner Freunde – für ruhigere Abende, schöne Einschlafmomente und kindgerechte Storys.";
const ogDescription =
	"Personalisierte Gutenachtgeschichten mit dem Namen deines Kindes und seiner Freunde – für entspanntere Abende und magische Einschlafmomente.";
const twitterDescription =
	"Beruhigende, personalisierte Gutenachtgeschichten für Kinder und Eltern.";

export const metadata: Metadata = {
	metadataBase: new URL(getBaseUrl()),
	title: {
		absolute: titleDefault,
		default: titleDefault,
		template: `%s | ${appName}`,
	},
	description,
	applicationName: appName,
	keywords: [
		"Nokoly",
		"personalisierte Gutenachtgeschichten",
		"Gutenachtgeschichten für Kinder",
		"Einschlafgeschichten",
		"Kindergeschichten",
		"Schlafenszeit",
		"Geschichten für Kinder",
		"personalisierte Geschichten",
		"Abendroutine",
		"Eltern App",
		"Kinder App",
		"beruhigende Geschichten",
	],
	openGraph: {
		type: "website",
		locale: "de_DE",
		title: titleDefault,
		description: ogDescription,
		siteName: appName,
		images: [
			{
				url: "/images/nokoly-icon.png",
				width: 512,
				height: 512,
				alt: "Nokoly – Personalisierte Gutenachtgeschichten",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Nokoly – Personalisierte Gutenachtgeschichten",
		description: twitterDescription,
		images: ["/images/nokoly-icon.png"],
	},
	icons: {
		icon: [{ url: "/images/nokoly-icon.png", type: "image/png", sizes: "512x512" }],
		apple: "/images/nokoly-apple-touch-icon.png",
	},
	appleWebApp: {
		capable: true,
		title: appName,
		statusBarStyle: "default",
	},
};

export default function RootLayout({ children }: PropsWithChildren) {
	return children;
}
