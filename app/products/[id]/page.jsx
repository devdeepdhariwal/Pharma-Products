import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';

async function getProduct(id) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store'
    });
    const data = await res.json();
    if (data.success) {
      const product = data.data.find(p => p._id === id);
      return product;
    }
  } catch (error) {
    console.error('Error:', error);
  }
  return null;
}

export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);
  
  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - ${product.composition}`,
    description: `${product.description}. ${product.benefits}. Available at Shree Shyam Drugs - Quality pharmaceutical products.`,
    keywords: [product.name, product.composition, 'pharmaceutical product', 'medicine', 'drugs', 'Shree Shyam Drugs'],
    openGraph: {
      title: `${product.name} | Shree Shyam Drugs`,
      description: product.description,
      images: [
        {
          url: product.imageUrl,
          width: 800,
          height: 600,
          alt: product.name,
        }
      ],
      type: 'product',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: [product.imageUrl],
    },
  };
}

export default async function ProductPage({ params }) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}

export const dynamic = 'force-dynamic';
