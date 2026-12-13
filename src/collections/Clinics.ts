import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { day, slug, startTime } from './fields'

// A festival: when it happens and what it is about. Its bookable times are in Time Slots.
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
        "This festival still has time slots. Open Time Slots and move each one to another festival or delete it (move or delete a slot's bookings first). Then delete the festival.",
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
    day,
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
        description: 'If your course gave you a personal code for warm-up 4, put it in this summary.',
      },
    },
    // Add new festival fields here, above the time slots list, so they also show above it in /admin.
    // Many-to-many: a festival has many pieces of equipment, and one piece is in many festivals.
    // Stored here; Equipment shows the other side with a join.
    { name: 'equipment', type: 'relationship', relationTo: 'equipment', hasMany: true },
    {
      name: 'capacity',
      type: 'number',
      min: 1,
      admin: { description: 'Capacity left in the timeslot.' },
    },
    // The reverse side (a join) of the one-to-many: one festival has many time slots. The link is
    // stored once, in each time slot's "clinic" field.
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
  ],
}
