'use client';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow h-full flex flex-col"
    >
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50">
        <motion.img 
          src={product.imageUrl} 
          alt={product.name}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white bg-opacity-90 backdrop-blur-sm px-3 py-1 rounded-full"
          >
            <span className="text-xs font-bold text-blue-700">NEW</span>
          </motion.div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold text-blue-800 mb-2"
        >
          {product.name}
        </motion.h3>
        
        <p className="text-gray-600 mb-3 font-semibold text-sm">{product.composition}</p>
        <p className="text-gray-700 mb-4 text-sm line-clamp-3">{product.description}</p>
        
        <div className="mb-4">
          <h4 className="font-semibold text-base text-blue-700 mb-2 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Benefits
          </h4>
          <p className="text-gray-600 text-sm line-clamp-2">{product.benefits}</p>
        </div>
        
        <div className="mt-auto">
          <h4 className="font-semibold text-base text-blue-700 mb-2 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Indications
          </h4>
          <p className="text-gray-600 text-sm line-clamp-3">{product.indications}</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
}
