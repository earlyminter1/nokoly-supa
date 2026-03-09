import { LocaleLink } from "@i18n/routing";
import type React from "react";

interface LegalMarkdownProps {
	content: string;
}

/** Renders raw markdown string as React elements (server-safe, no client MDX). */
export function LegalMarkdown({ content }: LegalMarkdownProps) {
	const blocks = content.split(/\n\n+/);
	const nodes = blocks.map((block, i) => {
		const trimmed = block.trim();
		if (!trimmed) return null;
		if (/^---\s*$/.test(trimmed)) {
			return <hr key={i} className="my-6 border-border" />;
		}
		if (/^###\s+.+/.test(trimmed)) {
			const text = trimmed.replace(/^###\s+/, "");
			return (
				<h3 key={i} className="mb-4 font-bold text-xl">
					{parseInline(text)}
				</h3>
			);
		}
		if (/^##\s+.+/.test(trimmed)) {
			const text = trimmed.replace(/^##\s+/, "");
			return (
				<h2 key={i} className="mb-4 mt-8 font-bold text-2xl first:mt-0">
					{parseInline(text)}
				</h2>
			);
		}
		if (/^[-*]\s+/m.test(trimmed)) {
			const items = trimmed.split(/\n/).filter((l) => /^[-*]\s+/.test(l));
			return (
				<ul key={i} className="mb-6 list-inside list-disc space-y-2 pl-4">
					{items.map((item, j) => (
						<li key={j}>{parseInline(item.replace(/^[-*]\s+/, ""))}</li>
					))}
				</ul>
			);
		}
		if (/^\d+\.\s+/m.test(trimmed)) {
			const items = trimmed.split(/\n/).filter((l) => /^\d+\.\s+/.test(l));
			return (
				<ol key={i} className="mb-6 list-inside list-decimal space-y-2 pl-4">
					{items.map((item, j) => (
						<li key={j}>
							{parseInline(item.replace(/^\d+\.\s+/, ""))}
						</li>
					))}
				</ol>
			);
		}
		return (
			<p key={i} className="mb-6 text-foreground/80 leading-relaxed">
				{parseInline(trimmed)}
			</p>
		);
	});

	return <>{nodes}</>;
}

function parseInline(text: string): React.ReactNode {
	const parts: React.ReactNode[] = [];
	let remaining = text;
	let key = 0;

	while (remaining.length > 0) {
		const linkMatch = remaining.match(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/);
		const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);
		const italicMatch = remaining.match(/\*([^*]+)\*/);

		let match: RegExpMatchArray | null = null;
		let type: "link" | "bold" | "italic" | null = null;
		let index = remaining.length;

		if (linkMatch && linkMatch.index !== undefined && linkMatch.index < index) {
			index = linkMatch.index;
			match = linkMatch;
			type = "link";
		}
		if (boldMatch && boldMatch.index !== undefined && boldMatch.index < index) {
			index = boldMatch.index;
			match = boldMatch;
			type = "bold";
		}
		if (italicMatch && italicMatch.index !== undefined && italicMatch.index < index) {
			index = italicMatch.index;
			match = italicMatch;
			type = "italic";
		}

		if (index > 0) {
			parts.push(
				<span key={key++}>{remaining.slice(0, index)}</span>,
			);
		}
		if (match && type === "link") {
			const href = match[2];
			const isInternal = href.startsWith("/") || href.startsWith("#");
			const children = parseInline(match[1]);
			parts.push(
				isInternal ? (
					<LocaleLink key={key++} href={href} className="text-primary underline">
						{children}
					</LocaleLink>
				) : (
					<a
						key={key++}
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary underline"
					>
						{children}
					</a>
				),
			);
			remaining = remaining.slice(index + match[0].length);
		} else if (match && type === "bold") {
			parts.push(
				<strong key={key++}>{match[1]}</strong>,
			);
			remaining = remaining.slice(index + match[0].length);
		} else if (match && type === "italic") {
			parts.push(
				<em key={key++}>{match[1]}</em>,
			);
			remaining = remaining.slice(index + match[0].length);
		} else {
			parts.push(<span key={key++}>{remaining}</span>);
			break;
		}
	}

	if (parts.length === 1 && typeof parts[0] === "object" && parts[0] !== null && "type" in parts[0] && parts[0].type === "span") {
		return (parts[0] as React.ReactElement).props.children;
	}
	return <>{parts}</>;
}
