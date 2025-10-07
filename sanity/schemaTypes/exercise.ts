import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'exercise',
    title: 'Exercise',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',

            type: 'string',
            description: 'The name of the exercise',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            description: 'A short description of what the exercise is and how it helps',
            rows: 3,
        }),
        defineField({
            name: 'difficulty',
            title: 'Difficulty',
            type: 'string',
            description: 'How challenging the exercise is',
            options: {
                list: [
                    { title: 'Beginner', value: 'beginner' },
                    { title: 'Intermediate', value: 'intermediate' },
                    { title: 'Advanced', value: 'advanced' },
                ],
                layout: 'radio',
            },
            initialValue: 'beginner',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'Image',
            type: 'image',
            description: 'An image illustrating the exercise',
            options: { hotspot: true },
            fields: [
                defineField({
                    name: 'alt',
                    title: 'Alt text',
                    type: 'string',
                    description:
                        'Alternative text describing the image for screen readers and SEO',
                }),
            ],
        }),
        defineField({
            name: 'videoURL',
            title: 'Video URL',
            type: 'string',
            description: 'A link to a video demonstrating proper form',
        }),
        defineField({
            name: 'isActive',
            title: 'Is Active',
            type: 'boolean',
            description: 'Whether this exercise should be available in the app',
            initialValue: true,
        }),
    ],
    preview: {
        select: {
            title: 'name',
            media: 'image',
            subtitle: 'difficulty',
        },
    },
})


