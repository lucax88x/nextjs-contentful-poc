import { getProductBySlug, getAllProductSlugs } from '@/lib/contentful'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const revalidate = 3600 // ISR: revalidate every hour

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs()
  
  return slugs.map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug)
  
  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  return {
    title: `${product.name} - Product Details`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <Link 
        href="/" 
        className="inline-block mb-6 text-blue-600 hover:text-blue-800 underline"
      >
        ← Back to Products
      </Link>
      
      <article className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        
        {product.price && (
          <div className="text-2xl font-semibold text-green-600 mb-6">
            ${product.price}
          </div>
        )}
        
        {product.description && (
          <div className="prose max-w-none mb-8">
            <p className="text-lg leading-relaxed">{product.description}</p>
          </div>
        )}
        
        <div className="mt-8 p-6 bg-gray-100 rounded-lg">
          <h3 className="font-semibold mb-2">Product Information</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>Product ID: {product.id}</p>
            <p>Slug: {product.slug}</p>
            <p>Last Updated: {new Date(product.updatedAt).toLocaleString()}</p>
            <p>Page Generated: {new Date().toISOString()}</p>
          </div>
        </div>
      </article>
    </main>
  )
}