import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';
import { editorialNewsLoader } from './loaders/editorial-news';
import { editorialImageSchema } from './lib/editorial-media';
import { NEWS_BRANCHES } from './lib/news';

const text = z.string().trim().min(1);
const order = z.number().int().nonnegative();
const institution = defineCollection({
  loader: file('src/content/institution.json'),
  schema: z.object({
    name: text,
    title: text,
    description: text,
    email: z.email(),
    address: text,
    city: text,
    province: text,
    postalCode: text,
    mapUrl: z.url().startsWith('https://www.google.com/maps/'),
    history: z.array(text).min(1),
  }),
});
const services = defineCollection({
  loader: file('src/content/services.json'),
  schema: z
    .object({
      order,
      name: text,
      caption: text,
      description: text,
      action: text,
      initiallyOpen: z.boolean(),
      details: z.array(z.object({ title: text, body: text })).default([]),
    })
    .and(
      z.discriminatedUnion('target', [
        z.object({ target: z.literal('email'), subject: text }),
        z.object({ target: z.literal('alojamiento') }),
      ]),
    ),
});
const branches = defineCollection({
  loader: file('src/content/branches.json'),
  schema: z.object({ order, name: text, overview: text.optional(), photoKey: text.optional() }),
});
const localities = defineCollection({
  loader: file('src/content/localities.json'),
  schema: z.object({
    name: text,
    summary: text,
    photoKeys: z.array(text).min(1),
    sections: z.array(z.object({ title: text, body: text })).min(1),
    links: z.array(z.object({ label: text, href: z.string().regex(/^\/(?!\/)/) })).min(1),
  }),
});
const stays = defineCollection({
  loader: file('src/content/stays.json'),
  schema: z.object({
    order,
    name: text,
    description: text,
    details: z.array(text).default([]),
    location: text.optional(),
    sourceNote: text.optional(),
  }),
});
const news = defineCollection({
  loader: editorialNewsLoader(),
  schema: z.object({
    title: text,
    summary: text,
    category: z.enum(['noticia', 'logro']),
    status: z.enum(['draft', 'published']),
    publishedAt: z.iso.datetime({ offset: true }),
    body: z.array(text).min(1),
    cover: text.optional(),
    coverImage: editorialImageSchema.optional(),
    galleryImages: z.array(editorialImageSchema).max(12).default([]),
    gallery: z.array(text).default([]),
    sourceContext: text.optional(),
    branches: z.array(z.enum(NEWS_BRANCHES)).max(6).default([]),
    eventDate: z.iso.date().optional(),
    featured: z.boolean().default(false),
    repoOnly: z.boolean().default(false),
    facebookUrl: z
      .url()
      .refine((value) => {
        const url = new URL(value);
        return (
          url.protocol === 'https:' &&
          !url.username &&
          !url.password &&
          ['facebook.com', 'www.facebook.com', 'm.facebook.com'].includes(url.hostname)
        );
      }, 'Se requiere un enlace HTTPS de Facebook.')
      .optional(),
  }),
});
const spaces = defineCollection({
  loader: file('src/content/spaces.json'),
  schema: z.object({
    order,
    name: text,
    locality: text,
    description: text,
    details: z.array(text).min(1),
    photoKeys: z.array(text),
    capacityNote: text.optional(),
    sourceNote: text,
  }),
});
export const collections = { institution, services, branches, localities, stays, news, spaces };
