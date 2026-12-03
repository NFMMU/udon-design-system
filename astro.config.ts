import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	site: "https://design.udonya.moe",
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Zen Kaku Gothic New",
			cssVariable: "--font-zen-kaku",
			weights: [700],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["Hiragino Sans", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "Noto Sans JP",
			cssVariable: "--font-noto-sans-jp",
			weights: ["400 700"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["Hiragino Sans", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "M PLUS 1 Code",
			cssVariable: "--font-m-plus-1-code",
			weights: [400],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["ui-monospace", "monospace"],
		},
	],
	integrations: [mdx(), sitemap(), react()],
	vite: {
		plugins: [tailwindcss()],
		ssr: { noExternal: ["@nfmmu/udon-react"] },
	},
});
