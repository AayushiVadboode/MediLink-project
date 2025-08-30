import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Camera, 
  FileText, 
  Filter, 
  ShoppingCart, 
  Star,
  Plus,
  Upload,
  Grid,
  List
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface Medicine {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  description: string;
  dosage: string;
}

const StorePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showPhotoSearch, setShowPhotoSearch] = useState(false);
  const [showPrescriptionUpload, setShowPrescriptionUpload] = useState(false);
  const { addToCart } = useCart();

  const categories = [
    'all', 'pain-relief', 'antibiotics', 'vitamins', 'cold-flu', 'digestive', 'heart', 'diabetes'
  ];

  const medicines: Medicine[] = [
    {
      id: '1',
      name: 'Paracetamol 500mg',
      price: 12.99,
      originalPrice: 15.99,
      image: 'https://images.pexels.com/photos/3683073/pexels-photo-3683073.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'pain-relief',
      rating: 4.8,
      reviews: 156,
      inStock: true,
      description: 'Effective pain relief and fever reducer',
      dosage: '500mg tablets'
    },
    {
      id: '2',
      name: 'Amoxicillin 250mg',
      price: 24.99,
      image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'antibiotics',
      rating: 4.6,
      reviews: 89,
      inStock: true,
      description: 'Broad-spectrum antibiotic for bacterial infections',
      dosage: '250mg capsules'
    },
    {
      id: '3',
      name: 'Vitamin D3 1000 IU',
      price: 18.99,
      originalPrice: 22.99,
      image: 'https://images.pexels.com/photos/3683075/pexels-photo-3683075.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'vitamins',
      rating: 4.9,
      reviews: 234,
      inStock: true,
      description: 'Essential vitamin D supplement for bone health',
      dosage: '1000 IU tablets'
    },
    {
      id: '4',
      name: 'Ibuprofen 400mg',
      price: 14.99,
      image: 'https://images.pexels.com/photos/3683076/pexels-photo-3683076.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'pain-relief',
      rating: 4.7,
      reviews: 178,
      inStock: true,
      description: 'Anti-inflammatory pain reliever',
      dosage: '400mg tablets'
    },
    {
      id: '5',
      name: 'Multivitamin Complex',
      price: 29.99,
      image: 'https://images.pexels.com/photos/3683077/pexels-photo-3683077.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'vitamins',
      rating: 4.5,
      reviews: 145,
      inStock: true,
      description: 'Complete daily vitamin and mineral supplement',
      dosage: 'One tablet daily'
    },
    {
      id: '6',
      name: 'Cough Syrup',
      price: 16.99,
      image: 'https://images.pexels.com/photos/3683078/pexels-photo-3683078.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'cold-flu',
      rating: 4.4,
      reviews: 92,
      inStock: false,
      description: 'Effective relief for dry and productive cough',
      dosage: '10ml three times daily'
    }
  ];

  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || medicine.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (medicine: Medicine) => {
    addToCart({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      image: medicine.image
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Medicine Store
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find and purchase authentic medicines with AI-powered search and prescription analysis
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          {/* Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search medicines by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            {/* AI Search Options */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPhotoSearch(true)}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Photo Search</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPrescriptionUpload(true)}
                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>Upload Prescription</span>
              </motion.button>
            </div>
          </div>

          {/* Categories and View Toggle */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Medicine Grid/List */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredMedicines.map((medicine, index) => (
            <motion.div
              key={medicine.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              <div className={`${viewMode === 'list' ? 'w-48 flex-shrink-0' : ''}`}>
                <img
                  src={medicine.image}
                  alt={medicine.name}
                  className={`w-full object-cover ${viewMode === 'list' ? 'h-full' : 'h-48'}`}
                />
                {medicine.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Sale
                  </div>
                )}
              </div>
              
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{medicine.name}</h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    medicine.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {medicine.inStock ? 'In Stock' : 'Out of Stock'}
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-2">{medicine.description}</p>
                <p className="text-gray-500 text-xs mb-4">{medicine.dosage}</p>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(medicine.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">
                    {medicine.rating} ({medicine.reviews} reviews)
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                      ${medicine.price}
                    </span>
                    {medicine.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        ${medicine.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(medicine)}
                    disabled={!medicine.inStock}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      medicine.inStock
                        ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:shadow-lg'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredMedicines.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No medicines found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters</p>
          </motion.div>
        )}
      </div>

      {/* Photo Search Modal */}
      {showPhotoSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Photo Search</h3>
            <p className="text-gray-600 mb-6">
              Upload a photo of your medicine and our AI will identify it instantly
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-6">
              <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Click to upload or drag and drop</p>
              <input type="file" accept="image/*" className="hidden" />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Choose Photo
              </button>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={() => setShowPhotoSearch(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Analyze Photo
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Prescription Upload Modal */}
      {showPrescriptionUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Upload Prescription</h3>
            <p className="text-gray-600 mb-6">
              Upload your prescription document and get AI-powered medicine recommendations
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-6">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Upload prescription (PDF, JPG, PNG)</p>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" />
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Choose File
              </button>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={() => setShowPrescriptionUpload(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                Analyze Prescription
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default StorePage;