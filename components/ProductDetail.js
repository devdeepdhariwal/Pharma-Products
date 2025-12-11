'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetail({ product }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center">
              <div className="bg-white rounded-full shadow-md">
                <Image 
                  src="/shm-logo.jpg" 
                  alt="Shree Shyam Drugs" 
                  width={200}
                  height={60}
                  className="h-14 w-auto object-contain py-1 px-4"
                />
              </div>
            </Link>
            <Link 
              href="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <ol className="flex items-center space-x-2 text-sm" itemScope itemType="https://schema.org/BreadcrumbList">
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <Link href="/" className="text-blue-600 hover:underline" itemProp="item">
                <span itemProp="name">Home</span>
              </Link>
              <meta itemProp="position" content="1" />
            </li>
            <li className="text-gray-400">/</li>
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <Link href="/#products" className="text-blue-600 hover:underline" itemProp="item">
                <span itemProp="name">Products</span>
              </Link>
              <meta itemProp="position" content="2" />
            </li>
            <li className="text-gray-400">/</li>
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <span className="text-gray-700 font-semibold" itemProp="name">{product.name}</span>
              <meta itemProp="position" content="3" />
            </li>
          </ol>
        </div>
      </div>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-6xl mx-auto"
          itemScope
          itemType="https://schema.org/Product"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="relative h-96 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl overflow-hidden">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                itemProp="image"
                priority
              />
            </div>

            {/* Content Section */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4" itemProp="name">{product.name}</h1>
              <p className="text-xl text-blue-700 font-semibold mb-6">{product.composition}</p>
              
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed" itemProp="description">{product.description}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Benefits</h2>
                <p className="text-gray-700 leading-relaxed">{product.benefits}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Indications</h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">{product.indications}</div>
              </div>

              <div itemProp="brand" itemScope itemType="https://schema.org/Brand" className="hidden">
                <span itemProp="name">Shree Shyam Drugs</span>
              </div>

              <div itemProp="offers" itemScope itemType="https://schema.org/Offer" className="hidden">
                <link itemProp="availability" href="https://schema.org/InStock" />
                <span itemProp="priceCurrency" content="INR"></span>
              </div>

              <Link 
                href="/#products"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                View All Products
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
