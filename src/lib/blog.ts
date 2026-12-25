import { getCollection } from "astro:content";

/** Every visible post, newest first. Drafts are only included in dev. */
export async function getPosts() {
    const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
    return posts.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** Frontmatter dates have no time zone, so format in UTC to keep the same day. */
export function formatDate(date: Date) {
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    });
}
