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
        *[_type == "product" && display != false] | order(_createdAt asc) {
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

export async function fetchPastWork() {
    const items = await client.fetch(`
        *[_type == "pastWork" && display != false && count(images[defined(asset)]) > 0] | order(_createdAt desc) {
            "id": _id,
            name,
            description,
            "images": images[defined(asset)].asset->url
        }
    `)

    return items.map((item) => ({
        ...item,
        images: (item.images ?? [])
            .filter(Boolean)
            .map((url) => `${url}?w=1200&fit=max&auto=format&q=80`),
    }))
}
