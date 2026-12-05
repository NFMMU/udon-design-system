import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const docs = defineCollection({
	loader: glob({ pattern: "**/*.mdx", base: "./src/content/docs" }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		// ヘッダーのトピックナビに紐づける名前（introduction / foundations / resources）。
		topic: z.string().optional(),
		// サイドバーやサイトマップでの並び順。小さいほど先頭。無いものは後ろ。
		index: z.number().optional(),
		// 開発中（astro dev）のみ表示し、本番ビルドでは非表示・検索対象外にする。
		draft: z.boolean().optional(),
	}),
});

export const collections = { docs };
