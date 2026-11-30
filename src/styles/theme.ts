export type Theme = "system" | "light" | "dark";

const cookieName = "niko-theme";
const storageKey = "theme";

export function readSharedTheme(): Theme | undefined {
	const value = document.cookie
		.split("; ")
		.find((entry) => entry.startsWith(`${cookieName}=`))
		?.slice(cookieName.length + 1);
	return value === "system" || value === "dark" || value === "light"
		? value
		: undefined;
}

export function saveTheme(theme: Theme) {
	const isPublicDomain =
		location.hostname === "0xniko.space" ||
		location.hostname.endsWith(".0xniko.space");
	const domain = isPublicDomain ? "; Domain=0xniko.space" : "";
	const secure = location.protocol === "https:" ? "; Secure" : "";
	// biome-ignore lint/suspicious/noDocumentCookie: A synchronous first-party preference is shared between the two sites.
	document.cookie = `${cookieName}=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${domain}${secure}`;
	try {
		if (theme === "system") localStorage.removeItem(storageKey);
		else localStorage.setItem(storageKey, theme);
	} catch {
		// The cookie remains available when local storage is disabled.
	}
}
