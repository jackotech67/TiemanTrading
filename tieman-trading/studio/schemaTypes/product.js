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
            name: 'specifications',
            title: 'Specifications',
            description: 'One per line, e.g. dimensions, timber, finish.',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'price',
            title: 'Price',
            description: 'Written how it should appear, e.g. $450 or From $300.',
            type: 'string',
        }),
        defineField({
            name: 'images',
            title: 'Product photos',
            description: 'Put the photo you want on the collection card first.',
            type: 'array',
            of: [defineArrayMember({type: 'image'})],
            validation: (rule) => rule.required().min(1),
        }),
    ],
})