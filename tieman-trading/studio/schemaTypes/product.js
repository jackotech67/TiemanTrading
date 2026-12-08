import {defineArrayMember, defineField, defineType} from 'sanity'

export const product = defineType({
    name: 'product',
    title: 'Product',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Product name',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 4,
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'images',
            title: 'Product photos',
            description: 'Put the photo you want on th collection card first.',
            type: 'array',
            of: [defineArrayMember({type: 'image'})],
            validation: (rule) => rule.required().min(1),
        }),
    ],
})