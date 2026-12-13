import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A music genre, such as rock or jazz. Users compare and filter festivals by it.
// Many-to-many: a festival has several genres, and a genre has several festivals. The link is stored
// once, on the festival (its `genres` field); the `festivals` join below reads it back, so a genre's
// page can list its festivals without a second copy of the link.
export const Genres: CollectionConfig = {
  slug: 'genres',
  labels: { singular: 'Genre', plural: 'Genres' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    { name: 'festivals', type: 'join', collection: 'clinics', on: 'genres' },
  ],
}
