import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const docs = defineCollection({
	loader: glob({ pattern: "**/*.mdx", base: "./src/content/docs" }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		// ヘッダーのトピックナビに紐づける名前（introduction / foundations / resources）。
		topic: z.string().optional(),
	}),
});

export const collections = { docs };
