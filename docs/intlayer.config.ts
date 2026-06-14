import type { CustomIntlayerConfig } from "@intlayer/types/config";
import * as Locales from "@intlayer/types/locales";

export const locales = [Locales.ENGLISH, Locales.FRENCH];
export const defaultLocale = Locales.ENGLISH;

const config: Partial<CustomIntlayerConfig> = {
	internationalization: {
		locales,
		defaultLocale,
		strictMode: "strict",
	},

	ai: {
		provider: "googlegenerativeai",
		model: "gemini-3-flash-preview",
		apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
	},

	editor: {
		backendURL: process.env.BACKEND_URL,
		// clientId: process.env.INTLAYER_CLIENT_ID,
		// clientSecret: process.env.INTLAYER_CLIENT_SECRET,
	},
};

export default config;
