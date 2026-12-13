import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { slug } from './fields'

// Where a festival takes place, such as a park or a field near a town. Users filter festivals by it.
// One-to-many: a festival has one location, and a location can host several festivals. The link is
// stored on the festival (its `location` field); the `festivals` join below reads it back.
export const Locations: CollectionConfig = {
  slug: 'locations',
  labels: { singular: 'Location', plural: 'Locations' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    // A festival must never point at a location that is gone, so a location in use cannot be deleted.
    beforeDelete: [
      preventDependentDeletion(
        'clinics',
        'location',
        'This location still has festivals. Open Festivals and choose another location for each one, then delete this location.',
      ),
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'city', type: 'text', required: true },
    { name: 'festivals', type: 'join', collection: 'clinics', on: 'location' },
  ],
}
