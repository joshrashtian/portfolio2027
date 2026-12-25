import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
    // Files starting with an underscore (like _template.mdx) are ignored
    loader: glob({
        base: "./src/content/blog",
        pattern: ["**/*.{md,mdx}", "!**/_*"],
    }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            published: z.coerce.date(),
            summary: z.string().optional(),
            type: z.string().optional(),
            tags: z.array(z.string()).default([]),
            // A web address, or a path to an image relative to the post
            cover: z.union([z.url(), image()]).optional(),
            // Drafts show up in dev but are left out of the build
            draft: z.boolean().default(false),
        }),
});

export const collections = { blog };
