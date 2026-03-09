import type { Organization, Session } from "@repo/auth";
import { apiClient } from "@shared/lib/api-client";
import type { NextRequest } from "next/server";

// Helper function to get the internal API URL
const getInternalApiUrl = (pathname: string, origin: string): string => {
	// For Railway deployments, use the private domain with HTTP
	if (process.env.RAILWAY_PRIVATE_DOMAIN) {
		const port = process.env.PORT || "3000";
		return `http://${process.env.RAILWAY_PRIVATE_DOMAIN}:${port}${pathname}`;
	}

	// For production deployments, use HTTP for internal communication
	// This avoids SSL certificate issues when making server-to-server calls
	if (process.env.NODE_ENV === "production" && process.env.INTERNAL_API_URL) {
		return new URL(pathname, process.env.INTERNAL_API_URL).toString();
	}

	// For production without INTERNAL_API_URL, try to use HTTP with localhost
	if (process.env.NODE_ENV === "production") {
		const url = new URL(origin);
		url.protocol = "http:";
		url.port = process.env.PORT || "3000";
		url.hostname = "localhost";
		return new URL(pathname, url).toString();
	}

	// In development, use the request origin
	return new URL(pathname, origin).toString();
};

export const getSession = async (req: NextRequest): Promise<Session | null> => {
	try {
		const response = await fetch(
			getInternalApiUrl(
				"/api/auth/get-session?disableCookieCache=true",
				req.nextUrl.origin,
			),
			{
				headers: {
					cookie: req.headers.get("cookie") || "",
				},
			},
		);

		if (!response.ok) {
			return null;
		}

		const session = await response.json();
		return session;
	} catch (error) {
		console.error("Error fetching session:", error);
		return null;
	}
};

export const getOrganizationsForSession = async (
	req: NextRequest,
): Promise<Organization[]> => {
	try {
		const response = await fetch(
			getInternalApiUrl(
				"/api/auth/organization/list",
				req.nextUrl.origin,
			),
			{
				headers: {
					cookie: req.headers.get("cookie") || "",
				},
			},
		);

		if (!response.ok) {
			return [];
		}

		return (await response.json()) ?? [];
	} catch (error) {
		console.error("Error fetching organizations:", error);
		return [];
	}
};

export const getPurchasesForSession = async (
	req: NextRequest,
	organizationId?: string,
) => {
	const response = await apiClient.payments.purchases.$get(
		{
			query: {
				organizationId,
			},
		},
		{
			headers: {
				cookie: req.headers.get("cookie") || "",
			},
		},
	);

	if (!response.ok) {
		return [];
	}

	const purchases = await response.json();

	return purchases;
};
