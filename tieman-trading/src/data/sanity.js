import { createClient } from '@sanity/client'

const client = createClient({
    projectId: 'h0sakh5j',
    dataset: 'production',
    apiVersion: '2025-02-19',
    perspective: 'published',
    useCdn: true,
})

export async function fetchProducts() {
    const products = await client.fetch(`
        *[_type == "product"] | order(_createdAt asc) {
            "id": _id,
            name,
            description,
            specifications,
            price,
            featured,
            "featuredImage": featuredImage.asset->url,
            "image": images[defined(asset->url)].asset->url
        }
    `)

    return products.map((product) => ({
        ...product,
        image: (product.image ?? []).map(
            (url) => `${url}?w=1000&fit=max&auto=format&q=80`
        ),
        featuredImage: product.featuredImage
            ? `${product.featuredImage}?w=1000&fit=max&auto=format&q=80`
            : null,
    }))
}