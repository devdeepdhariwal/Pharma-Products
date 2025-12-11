export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shreeshyamdrugs.com';

  // Fetch all products
  let products = [];
  try {
    const res = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store'
    });
    const data = await res.json();
    if (data.success) {
      products = data.data;
    }
  } catch (error) {
    console.error('Error fetching products for sitemap:', error);
  }

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  // Dynamic product pages
  const productPages = products.map((product) => ({
    url: `${baseUrl}/products/${product._id}`,
    lastModified: new Date(product.createdAt || Date.now()),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticPages, ...productPages];
}
