'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import Image from 'next/image';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    fetchProducts();
    // Hide welcome screen after 4 seconds
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Welcome Screen */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 flex items-center justify-center"
          >
            <div className="text-center px-4 max-w-4xl">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, type: "spring" }}
                className="mb-8"
              >
                <div className="inline-block shadow-2xl">
                  <Image 
                    src="/shm-logo.jpeg" 
                    alt="Shree Shyam Drugs Logo" 
                    width={300}
                    height={200}
                    className="rounded-[70px] object-cover"
                    priority
                  />
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif"
              >
                WELCOME TO
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-4xl md:text-6xl font-bold text-yellow-400 mb-8 font-serif"
              >
                SHREE SHYAM DRUGS
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-3xl mx-auto"
              >
                Collaborating with leading manufacturers that follow the most rigorous quality control standards to ensure the availability of cost‑effective, highly efficacious drugs for mankind.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2 }}
                className="mt-12"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-white text-sm"
                >
                  Loading...
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website */}
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        {/* Header/Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 4 }}
          className="bg-white shadow-md sticky top-0 z-40"
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center">
                <div className="inline-block rounded-[80px] shadow-2xl">
                  <Image 
                    src="/shm-logo.jpeg" 
                    alt="Shree Shyam Drugs Logo" 
                    width={170}
                    height={120}
                    className="rounded-[80px] border-1 border-blue-600 object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <a href="#products" className="text-blue-900 hover:text-blue-500 rounded-full px-2 border-l-2 font-semibold transition-colors  hidden md:block">Products</a>
                <a href="#about" className="text-blue-900 hover:text-blue-500 rounded-full px-2 border-l-2 font-semibold transition-colors hidden md:block">About</a>
                <a href="#contact" className="text-blue-900 hover:text-blue-500 rounded-full px-2 border-l-2 font-semibold transition-colors hidden md:block">Contact</a>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Hero Banner */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4.2 }}
          className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white py-16 md:py-24 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            }}></div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 4.5 }}
                className="text-3xl md:text-5xl font-bold mb-6"
              >
                Leading Pharmaceutical Distributor
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 4.7 }}
                className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed"
              >
                Committed to delivering cost-effective, highly efficacious pharmaceutical products through partnerships with manufacturers who maintain the highest quality control standards.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 4.9 }}
                className="grid grid-cols-3 gap-4 md:gap-8 max-w-3xl mx-auto"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-4 md:p-6 border-2 border-white shadow-xl"
                >
                  <div className="text-3xl md:text-5xl font-bold mb-2 text-blue-700">{products.length}+</div>
                  <div className="text-sm md:text-base text-gray-700 font-semibold">Products</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-br from-white to-green-50 rounded-xl p-4 md:p-6 border-2 border-white shadow-xl"
                >
                  <div className="text-3xl md:text-5xl font-bold mb-2 text-green-700">100%</div>
                  <div className="text-sm md:text-base text-gray-700 font-semibold">Quality</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-4 md:p-6 border-2 border-white shadow-xl"
                >
                  <div className="text-3xl md:text-5xl font-bold mb-2 text-purple-700">24/7</div>
                  <div className="text-sm md:text-base text-gray-700 font-semibold">Support</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Why Choose Us Section */}
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Shree Shyam Drugs</h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Your trusted partner for quality pharmaceutical solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  icon: (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  title: 'Quality Assured',
                  description: 'Rigorous quality control standards'
                },
                {
                  icon: (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: 'Cost-Effective',
                  description: 'Affordable pricing without compromising quality'
                },
                {
                  icon: (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: 'Highly Efficacious',
                  description: 'Proven effective pharmaceutical solutions'
                },
                {
                  icon: (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  ),
                  title: 'Trusted Partners',
                  description: 'Collaboration with leading manufacturers'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-8 text-center shadow-lg hover:shadow-2xl transition-all"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-xl mb-4"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Our Products</h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive range of pharmaceutical products for various healthcare needs
              </p>
            </motion.div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full"
                />
              </div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto"
              >
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <p className="text-gray-900 text-2xl font-bold mb-2">Products Coming Soon</p>
                <p className="text-gray-600 text-lg">We are preparing an extensive catalog for you</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
                {products.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Contact/Footer Section */}
        <footer id="contact" className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 text-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="inline-block shadow-2xl">
                  <Image 
                    src="/shm-logo.jpeg" 
                    alt="Shree Shyam Drugs Logo" 
                    width={200}
                    height={100}
                    className="rounded-[70px] object-cover"
                    priority
                  />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Shree Shyam Drugs</h3>
              <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Collaborating with leading manufacturers that follow the most rigorous quality control standards to ensure the availability of cost‑effective, highly efficacious drugs for mankind.
              </p>
              
              <div className="border-t border-white border-opacity-20 pt-8 mt-8">
                <p className="text-blue-200">&copy; 2025 Shree Shyam Drugs. All rights reserved.</p>
                <p className="text-blue-300 text-sm mt-2">Quality Healthcare Solutions for a Better Tomorrow</p>
              </div>
            </motion.div>
          </div>
        </footer>
      </div>
    </>
  );
}
