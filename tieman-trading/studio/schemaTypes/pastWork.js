import {defineArrayMember, defineField, defineType} from 'sanity'

export const pastWork = defineType({
    name: 'pastWork',
    title: 'Past work',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
        }),
        defineField({
            name: 'images',
            title: 'Photos',
            description: 'The first photo is shown first.',
            type: 'array',
            of: [defineArrayMember({type: 'image', options: {hotspot: true}})],
            validation: (rule) => rule.required().min(1),
        }),
        defineField({
            name: 'display',
            title: 'Display piece',
            description: 'Untick to hide this piece from the website.',
            type: 'boolean',
            initialValue: true,
        }),
    ],
})
