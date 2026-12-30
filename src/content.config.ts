import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const testimonialSchema = z.object({
	author: z.string(),
	tags: z.array(z.string()),
	notes: z.optional(z.string()),
});

const faqEntry = z.object({
	title: z.string(),
	simple: z.string(),
	image: z.string(),
	faq_group: z.int(),
	faq_index: z.int(),
});

const faqSchema = z.discriminatedUnion("published", [
	faqEntry.extend({ published: z.literal(true) }),
	faqEntry.partial().extend({ published: z.literal(false) }),
]);

const testimonialsEn = defineCollection({
	loader: glob({ base: "./src/content/en/testimonials", pattern: "**/*.{md,mdx}" }),
	schema: testimonialSchema,
});
const testimonialsRu = defineCollection({
	loader: glob({ base: "./src/content/ru/testimonials", pattern: "**/*.{md,mdx}" }),
	schema: testimonialSchema,
});
// TOKISIN

const faqEntriesEn = defineCollection({
	loader: glob({ base: "./src/content/en/faq", pattern: "**/*.{md,mdx}" }),
	schema: faqSchema,
});
const faqEntriesRu = defineCollection({
	loader: glob({ base: "./src/content/ru/faq", pattern: "**/*.{md,mdx}" }),
	schema: faqSchema,
});
// TOKISIN

export const collections = {
	testimonialsEn,
	testimonialsRu,
	// TOKISIN

	faqEntriesEn,
	faqEntriesRu,
	// TOKISIN
};
