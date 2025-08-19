import { createClient } from 'contentful'

if (!process.env.CONTENTFUL_SPACE_ID) {
  throw new Error('CONTENTFUL_SPACE_ID is required')
}

if (!process.env.CONTENTFUL_ACCESS_TOKEN) {
  throw new Error('CONTENTFUL_ACCESS_TOKEN is required')
}

export const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
})

export type Product = {
  id: string
  name: string
  description?: string
  price?: number
  slug: string
  updatedAt: string
}

export async function getProducts(): Promise<Product[]> {
  try {
    const entries = await client.getEntries({
      content_type: 'product',
    })

    return entries.items.map((item) => ({
      id: item.sys.id,
      name: item.fields.name as string,
      description: item.fields.description as string,
      price: item.fields.price as number,
      slug: item.fields.slug as string,
      updatedAt: item.sys.updatedAt,
    }))
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const entries = await client.getEntries({
      content_type: 'product',
      'fields.slug': slug,
      limit: 1,
    })

    if (entries.items.length === 0) {
      return null
    }

    const item = entries.items[0]
    return {
      id: item.sys.id,
      name: item.fields.name as string,
      description: item.fields.description as string,
      price: item.fields.price as number,
      slug: item.fields.slug as string,
      updatedAt: item.sys.updatedAt,
    }
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

export async function getAllProductSlugs(): Promise<string[]> {
  try {
    const entries = await client.getEntries({
      content_type: 'product',
      select: ['fields.slug'],
    })

    return entries.items.map(item => item.fields.slug as string)
  } catch (error) {
    console.error('Error fetching product slugs:', error)
    return []
  }
}

