import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Nokoly – Personalisierte Gutenachtgeschichten",
		short_name: "Nokoly",
		description:
			"Personalisierte Gutenachtgeschichten für ruhigere Abende und schöne Einschlafmomente.",
		start_url: "/",
		display: "standalone",
		background_color: "#0f172a",
		theme_color: "#1e3a5f",
		lang: "de",
		icons: [
			{
				src: "/images/nokoly-icon.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/images/nokoly-icon.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
	};
}
