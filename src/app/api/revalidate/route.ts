import { revalidatePath } from 'next/cache'
import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret')
  
  if (!process.env.REVALIDATE_SECRET) {
    return Response.json({ message: 'REVALIDATE_SECRET not configured' }, { status: 500 })
  }
  
  if (secret !== process.env.REVALIDATE_SECRET) {
    return Response.json({ message: 'Invalid secret' }, { status: 401 })
  }

  try {
    const body = await request.json()
    console.log('Webhook received:', body)

    const revalidatedPaths = []

    // Always revalidate homepage
    // revalidatePath('/')
    // revalidatedPaths.push('/')

    // Check if this is a product-related webhook
    if (body?.sys?.contentType?.sys?.id === 'product') {
      // Revalidate all product pages
      // revalidatePath('/products/[slug]', 'page')
      // revalidatedPaths.push('/products/[slug]')
      
      // If we have the specific product slug, revalidate that specific page
      if (body?.fields?.slug) {
        const slug = typeof body.fields.slug === 'string' 
          ? body.fields.slug 
          : body.fields.slug['en-US'] || body.fields.slug[Object.keys(body.fields.slug)[0]]
        
        if (slug) {
          revalidatePath(`/products/${slug}`)
          revalidatedPaths.push(`/products/${slug}`)
        }
      }
    }

    console.log('revalidated', revalidatedPaths);
    
    // Check if this is a page-related webhook (for homepage content)
    if (body?.sys?.contentType?.sys?.id === 'page') {
      // Homepage is already revalidated above
    }
    
    return Response.json({
      revalidated: true,
      message: 'Pages revalidated successfully',
      paths: revalidatedPaths,
      contentType: body?.sys?.contentType?.sys?.id,
      timestamp: new Date().toISOString()
    })
  } catch (err) {
    console.error('Revalidation error:', err)
    return Response.json({ 
      message: 'Error revalidating',
      error: err instanceof Error ? err.message : 'Unknown error'
    }, { status: 500 })
  }
}

