import Link from "next/link";
import { cn } from "@ui/lib";

// Set your store links here (used in Hero and Final CTA)
const APP_STORE_URL = "#";
const PLAY_STORE_URL = "#";

const buttonBase =
	"inline-flex h-14 items-center gap-3 rounded-[1.25rem] px-6 py-3.5 font-bold text-white text-base shadow-xl transition-all duration-300 ease-out active:scale-95";

export function StoreButtons({ className }: { className?: string }) {
	return (
		<div
			className={cn(
				"flex flex-wrap items-center justify-center gap-5",
				className,
			)}
		>
			<Link
				href={APP_STORE_URL}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(
					buttonBase,
					"bg-gradient-to-br from-violet-400 via-purple-500 to-fuchsia-600",
					"border-2 border-white/30 shadow-[0_10px_40px_-10px_rgba(139,92,246,0.4)]",
					"hover:scale-110 hover:shadow-[0_25px_50px_-12px_rgba(139,92,246,0.5)] hover:border-white/50",
				)}
				aria-label="App im App Store laden"
			>
				<AppleIcon className="size-7 shrink-0 drop-shadow-sm" />
				<span className="drop-shadow-sm">App Store</span>
			</Link>
			<Link
				href={PLAY_STORE_URL}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(
					buttonBase,
					"bg-gradient-to-br from-emerald-400 via-green-500 to-cyan-600",
					"border-2 border-white/30 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.4)]",
					"hover:scale-110 hover:shadow-[0_25px_50px_-12px_rgba(16,185,129,0.5)] hover:border-white/50",
				)}
				aria-label="App bei Google Play laden"
			>
				<GooglePlayIcon className="size-6 shrink-0 drop-shadow-sm" />
				<span className="drop-shadow-sm">Google Play</span>
			</Link>
		</div>
	);
}

function AppleIcon({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden
		>
			<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.2-1.2.41-2.35 1.05-3.11z" />
		</svg>
	);
}

function GooglePlayIcon({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" aria-hidden>
			<path
				fill="currentColor"
				d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z"
			/>
		</svg>
	);
}
