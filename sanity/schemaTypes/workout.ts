import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
    name: 'workout',
    title: 'Workout',
    type: 'document',
    fields: [
        defineField({
            name: 'userId',
            title: 'User ID',
            type: 'string',
            description: "User's Clerk ID",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'datetime',
            description: 'When the workout happened',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'duration',
            title: 'Duration (minutes)',
            type: 'number',
            description: 'Workout length in minutes',
            validation: (Rule) => Rule.min(0).precision(0),
        }),
        defineField({
            name: 'exercises',
            title: 'Exercises',
            type: 'array',
            description:
                'Exercises performed in this workout with set details like reps and weight',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'workoutExercise',
                    fields: [
                        defineField({
                            name: 'exercise',
                            title: 'Exercise',
                            type: 'reference',
                            to: [{ type: 'exercise' }],
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'sets',
                            title: 'Sets',
                            type: 'array',
                            description: 'Sets performed for this exercise',
                            of: [
                                defineArrayMember({
                                    type: 'object',
                                    name: 'set',
                                    fields: [
                                        defineField({
                                            name: 'reps',
                                            title: 'Reps',
                                            type: 'number',
                                            validation: (Rule) => Rule.min(0).precision(0),
                                        }),
                                        defineField({
                                            name: 'weight',
                                            title: 'Weight',
                                            type: 'number',
                                            description: 'Numeric weight value',
                                            validation: (Rule) => Rule.min(0),
                                        }),
                                        defineField({
                                            name: 'weightUnit',
                                            title: 'Weight Unit',
                                            type: 'string',
                                            options: {
                                                list: [
                                                    { title: 'Pounds (lbs)', value: 'lbs' },
                                                    { title: 'Kilograms (kgs)', value: 'kgs' },
                                                ],
                                                layout: 'radio',
                                            },
                                            initialValue: 'lbs',
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                    preview: {
                        select: {
                            title: 'exercise.name',
                            sets: 'sets',
                        },
                        prepare({ title, sets }) {
                            const count = Array.isArray(sets) ? sets.length : 0
                            let first = ''
                            if (Array.isArray(sets) && sets[0]) {
                                const s = sets[0]
                                const reps = typeof s?.reps === 'number' ? `${s.reps} reps` : ''
                                const weight = typeof s?.weight === 'number' ? `${s.weight}${s?.weightUnit ? ' ' + s.weightUnit : ''}` : ''
                                first = [reps, weight].filter(Boolean).join(' • ')
                            }
                            const subtitle = [
                                `${count} set${count === 1 ? '' : 's'}`,
                                first,
                            ].filter(Boolean).join(' • ')
                            return {
                                title: title || 'Exercise',
                                subtitle,
                            }
                        },
                    },
                }),
            ],
        }),
    ],
    preview: {
        select: {
            date: 'date',
            userId: 'userId',
            duration: 'duration',
            exercises: 'exercises',
        },
        prepare({ date, userId, duration, exercises }) {
            const dateStr = date ? new Date(date).toLocaleString() : 'Untitled Workout'
            const count = Array.isArray(exercises) ? exercises.length : 0
            const subtitleParts = [] as string[]
            if (typeof duration === 'number') subtitleParts.push(`${duration} min`)
            subtitleParts.push(`${count} exercise${count === 1 ? '' : 's'}`)
            return {
                title: dateStr,
                subtitle: `${subtitleParts.join(' • ')} • ${userId ?? 'No user'}`,
            }
        },
    },
})


