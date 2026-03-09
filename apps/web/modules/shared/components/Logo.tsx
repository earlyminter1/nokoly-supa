import { cn } from "@ui/lib";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
	return (
		<Image
			src="/images/logo.png"
			alt="Nokoly"
			width={150}
			height={150}
			className={cn("h-auto w-[150px] shrink-0 object-contain", className)}
			priority
		/>
	);
}
