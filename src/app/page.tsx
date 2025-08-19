import Link from "next/link";
import { getProducts } from "@/lib/contentful";

export const revalidate = 3600; // ISR: revalidate every hour

export default async function Home() {
	const products = await getProducts();

	return (
		<main className="container mx-auto px-4 py-8">
			<section>
				<h2 className="text-2xl font-semibold mb-6">Our Products</h2>

				{products.length === 0 ? (
					<div className="text-center py-12">
						<p className="text-gray-600 mb-4">No products available.</p>
						<p className="text-sm text-gray-500">
							Please check your Contentful configuration.
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{products.map((product) => (
							<Link
								key={product.id}
								href={`/products/${product.slug}`}
								className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
							>
								<h3 className="text-xl font-semibold mb-2">{product.name}</h3>

								{product.description && (
									<p className="text-gray-600 mb-4 line-clamp-3">
										{product.description}
									</p>
								)}

								{product.price && (
									<div className="text-lg font-bold text-green-600 mb-4">
										${product.price}
									</div>
								)}

								<div className="text-sm text-blue-600 font-medium">
									View Details →
								</div>

								<div className="text-xs text-gray-400 mt-2">
									Updated: {new Date(product.updatedAt).toLocaleDateString()}
								</div>
							</Link>
						))}
					</div>
				)}
			</section>

			<div className="mt-12 p-4 bg-gray-100 rounded">
				<p className="text-sm text-gray-600">
					Generated at: {new Date().toISOString()}
				</p>
				<p className="text-sm text-gray-600">
					Products found: {products.length}
				</p>
			</div>
		</main>
	);
}
