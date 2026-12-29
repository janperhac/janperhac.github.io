import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const publications = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
    schema: z.object({
        title: z.string(),
        author: z.string().optional(),
        date: z.string().optional(),
        journal: z.string().optional(),
        type: z.enum(['journal', 'conference', 'preprint']),
        abstract: z.string().optional(),
        doi: z.string().optional(),
        pdf: z.string().url().optional(),
        citationCount: z.number().int().nonnegative().optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
    }),
});

const talks = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        event: z.string().optional(),
        venue: z.string().optional(),
        invited: z.boolean().default(false),
        time: z.string().optional(),
        format: z.string(),
        author: z.string().optional(),
        abstract: z.string().optional(),
        links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
        external_url: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        image: z.string().optional(),
    }),
});

const posts = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        description: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
    }),
});

const teaching = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/teaching" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        institution: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().url().optional(),
        roles: z.array(z.string()).default([]),
        active: z.boolean().default(true),
        image: image(),
        /** Variant of the image for the dark theme. */
        imageDark: image().optional(),
        imageAlt: z.string(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        /** Set to false when the text already shows the content of the image. */
        showImage: z.boolean().default(true),
        order: z.number().int(),
        periods: z.array(z.string()).default([]),
    }),
});

/** Text below the course list on the Teaching page. */
const teachingOverview = defineCollection({
    loader: glob({ pattern: "teaching.md", base: "./src/content" }),
    schema: z.object({ title: z.string() }),
});

const bio = defineCollection({
    loader: glob({ pattern: "bio.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        avatar: z.string(),
        shortBio: z.string().optional(),
        institution: z.string().optional(),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string().optional(),
        category: z.enum(['principal-investigator', 'international', 'domestic']),
        role: z.string(),
        grant: z.string(),
        period: z.string(),
        startYear: z.number().int(),
        current: z.boolean(),
        acronym: z.string().optional(),
        roleNote: z.string().optional(),
        /** The project's own website, shown as a button. */
        website: z.string().url().optional(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        image: image(),
        /** Variant of the image for the dark theme. */
        imageDark: image().optional(),
        imageAlt: z.string(),
    }),
});

const tools = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/tools" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        url: z.string().url(),
        paper: z.string().url().optional(),
        slides: z.string().url().optional(),
        source: z.string().url().optional(),
        image: image(),
        /** Variant of the image for the dark theme. */
        imageDark: image().optional(),
        imageAlt: z.string(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        order: z.number().int(),
    }),
});

const memberships = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/memberships" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        url: z.string().url(),
        links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
        image: image(),
        /** Variant of the image for the dark theme. */
        imageDark: image().optional(),
        imageAlt: z.string(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        order: z.number().int(),
    }),
});

const stays = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/stays" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        image: image(),
        /** Variant of the image for the dark theme. */
        imageDark: image().optional(),
        imageAlt: z.string(),
        credits: z.array(z.object({
            subject: z.string(),
            author: z.string(),
            license: z.string(),
            licenseUrl: z.string().url(),
            source: z.string().url(),
        })).default([]),
        facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
        order: z.number().int(),
    }),
});

const cv = defineCollection({
    loader: glob({ pattern: "cv.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        title: z.string(),
        interests: z.array(z.string()).optional(),
        experience: z.array(z.object({
            role: z.string(),
            institution: z.string(),
            period: z.string(),
            description: z.string(),
        })).optional(),
        education: z.array(z.object({
            degree: z.string(),
            institution: z.string(),
            period: z.string(),
            thesis: z.string().optional(),
            description: z.string().optional(),
        })).optional(),
    }),
});

export const collections = {
    'publications': publications,
    'talks': talks,
    'posts': posts,
    'bio': bio,
    'projects': projects,
    'tools': tools,
    'memberships': memberships,
    'stays': stays,
    'cv': cv,
    'teaching': teaching,
    'teachingOverview': teachingOverview,
};
