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
            name: 'display',
            title: 'Display product',
            description: 'Untick to hide this product from the website.',
            type: 'boolean',
            initialValue: true,
        }),
        defineField({
            name: 'featured',
            title: 'Featured',
            description: 'Tick to open this product from the Featured Piece on the home page.',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'featuredImage',
            title: 'Featured image',
            description: 'Optional cut-out photo for the home page. Uses the first product photo if empty.',
            type: 'image',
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