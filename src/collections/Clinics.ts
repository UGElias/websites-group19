import type { CollectionConfig, DateFieldValidation } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { slug, startTime } from './fields'

// A festival cannot end before it starts. Checked here, so a mistake in /admin shows next to the
// field instead of a wrong date on the site.
const endNotBeforeStart: DateFieldValidation = (value, { siblingData }) => {
  const start = (siblingData as { startDate?: string | null }).startDate
  if (value && start && new Date(value) < new Date(start)) {
    return 'The last day cannot be before the first day.'
  }
  return true
}

// A festival: when and where it happens, what it costs and what it is about. Its bookable days are
// in Time Slots (shown as "Festival days" in /admin).
// The slug stays `clinics`: renaming a collection's slug needs a migration, and the course's checks
// read this name. Editors see "Festivals" in /admin, from the labels below.
export const Clinics: CollectionConfig = {
  slug: 'clinics',
  labels: { singular: 'Festival', plural: 'Festivals' },
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    beforeDelete: [
      preventDependentDeletion(
        'timeSlots',
        'clinic',
        "This festival still has festival days. Open Festival days and move each one to another festival or delete it (move or delete a day's bookings first). Then delete the festival.",
      ),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    startTime,
    {
      name: 'endTime',
      type: 'text',
      required: true,
      admin: {
        description: 'Use the 24-hour clock, for example 17:00.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'If your course gave you a personal code for warm-up 4, put it in this summary.',
      },
    },
    // Add new festival fields here, above the time slots list, so they also show above it in /admin.
    // None of the fields below is required: festivals already exist in the databases, and a required
    // field would stop the migration on every festival that has no value yet.
    {
      name: 'startDate',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
        description: 'The first day of the festival.',
      },
    },
    {
      name: 'endDate',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
        description: 'The last day of the festival. Leave it empty for a festival of one day.',
      },
      validate: endNotBeforeStart,
    },
    {
      name: 'price',
      type: 'number',
      min: 0,
      admin: {
        description:
          'The price of a ticket for one festival day, in euros. Only shown: nobody pays on this site.',
      },
    },
    // One-to-many: a festival takes place at one location; a location can host many festivals.
    { name: 'location', type: 'relationship', relationTo: 'locations' },
    // Many-to-many: a festival has several genres, and a genre has several festivals. Stored here;
    // Genres shows the other side with a join (src/collections/Genres.ts).
    { name: 'genres', type: 'relationship', relationTo: 'genres', hasMany: true },
    // The reverse side (a join) of the one-to-many: one festival has many time slots. The link is
    // stored once, in each time slot's "clinic" field.
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
    {
      name: 'whatToBring',
      type: 'array',
      label: 'What to bring',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
  ],
}
