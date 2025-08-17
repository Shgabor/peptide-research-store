import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { ShoppingCart, Search, Menu, X, Plus, Minus, AlertTriangle, CheckCircle, Beaker, Shield, Award, Truck } from 'lucide-react'
import StripeCheckout from './components/StripeCheckout.jsx'
import OrderConfirmation from './components/OrderConfirmation.jsx'
import './App.css'

// Phase 1 Product Data
const products = [
  {
    id: 1,
    name: "BPC-157",
    fullName: "Body Protection Compound-157",
    sizes: [
      { size: "5mg", price: 52.00, id: "bpc157-5mg" },
      { size: "10mg", price: 97.00, id: "bpc157-10mg" }
    ],
    purity: "≥99%",
    category: "Core Research",
    description: "Stable gastric pentadecapeptide extensively studied for tissue repair and wound healing research applications.",
    applications: "Tissue repair studies, wound healing research, gastrointestinal research",
    formula: "C62H98N16O22",
    molecularWeight: "1419.53 g/mol",
    storage: "Store at -20°C",
    featured: true
  },
  {
    id: 2,
    name: "TB-500",
    fullName: "Thymosin Beta-4",
    sizes: [
      { size: "5mg", price: 78.00, id: "tb500-5mg" },
      { size: "10mg", price: 142.00, id: "tb500-10mg" }
    ],
    purity: "≥99%",
    category: "Core Research",
    description: "Synthetic version of naturally occurring peptide present in virtually all human and animal cells.",
    applications: "Wound healing studies, cellular migration research, angiogenesis studies",
    formula: "C212H350N56O78S",
    molecularWeight: "4963.4 g/mol",
    storage: "Store at -20°C",
    featured: true
  },
  {
    id: 3,
    name: "IGF-1 LR3",
    fullName: "Long R3 Insulin-like Growth Factor-I",
    sizes: [
      { size: "1mg", price: 156.00, id: "igf1lr3-1mg" }
    ],
    purity: "≥98%",
    category: "Core Research",
    description: "Modified version of IGF-1 with enhanced stability and reduced binding to IGF-binding proteins.",
    applications: "Growth factor studies, cellular proliferation research, metabolic studies",
    formula: "C400H625N111O115S9",
    molecularWeight: "9117.5 g/mol",
    storage: "Store at -20°C",
    featured: true
  },
  {
    id: 4,
    name: "CJC-1295",
    fullName: "Modified GRF 1-29",
    sizes: [
      { size: "2mg (no DAC)", price: 89.00, id: "cjc1295-2mg" },
      { size: "2mg (with DAC)", price: 124.00, id: "cjc1295dac-2mg" }
    ],
    purity: "≥99%",
    category: "Core Research",
    description: "Synthetic analog of growth hormone-releasing hormone with increased stability.",
    applications: "Growth hormone release studies, metabolic research, sleep studies",
    formula: "C165H271N47O46",
    molecularWeight: "3647.28 g/mol",
    storage: "Store at -20°C",
    featured: false
  },
  {
    id: 5,
    name: "GHRP-6",
    fullName: "Growth Hormone Releasing Peptide-6",
    sizes: [
      { size: "5mg", price: 68.00, id: "ghrp6-5mg" }
    ],
    purity: "≥99%",
    category: "Core Research",
    description: "Synthetic hexapeptide that stimulates growth hormone release from the anterior pituitary.",
    applications: "Growth hormone secretion studies, appetite research, sleep studies",
    formula: "C46H56N12O6",
    molecularWeight: "872.97 g/mol",
    storage: "Store at -20°C",
    featured: false
  },
  {
    id: 6,
    name: "Ipamorelin",
    fullName: "Ipamorelin",
    sizes: [
      { size: "5mg", price: 89.00, id: "ipamorelin-5mg" }
    ],
    purity: "≥99%",
    category: "Core Research",
    description: "Selective growth hormone secretagogue with minimal side effects in research applications.",
    applications: "Selective GH release studies, metabolic research, aging studies",
    formula: "C38H49N9O5",
    molecularWeight: "711.85 g/mol",
    storage: "Store at -20°C",
    featured: false
  },
  {
    id: 7,
    name: "AOD-9604",
    fullName: "Anti-Obesity Drug 9604",
    sizes: [
      { size: "5mg", price: 78.00, id: "aod9604-5mg" }
    ],
    purity: "≥99%",
    category: "Metabolic Research",
    description: "Modified fragment of human growth hormone studied for metabolic effects.",
    applications: "Metabolic studies, lipolysis research, obesity research",
    formula: "C78H123N23O23S2",
    molecularWeight: "1812.08 g/mol",
    storage: "Store at -20°C",
    featured: false
  },
  {
    id: 8,
    name: "MGF",
    fullName: "Mechano Growth Factor",
    sizes: [
      { size: "2mg", price: 134.00, id: "mgf-2mg" }
    ],
    purity: "≥98%",
    category: "Core Research",
    description: "Splice variant of IGF-1 produced in response to mechanical stress on muscle tissue.",
    applications: "Muscle repair studies, satellite cell research, tissue regeneration",
    formula: "C121H200N42O39",
    molecularWeight: "2867.15 g/mol",
    storage: "Store at -20°C",
    featured: false
  },
  {
    id: 9,
    name: "HGH Fragment 176-191",
    fullName: "Human Growth Hormone Fragment 176-191",
    sizes: [
      { size: "5mg", price: 92.00, id: "hghfrag-5mg" }
    ],
    purity: "≥99%",
    category: "Metabolic Research",
    description: "Modified form of amino acids 176-191 of human growth hormone.",
    applications: "Lipolysis studies, metabolic research, fat oxidation studies",
    formula: "C78H125N23O23S2",
    molecularWeight: "1815.08 g/mol",
    storage: "Store at -20°C",
    featured: false
  },
  {
    id: 10,
    name: "Hexarelin",
    fullName: "Hexarelin",
    sizes: [
      { size: "2mg", price: 118.00, id: "hexarelin-2mg" }
    ],
    purity: "≥99%",
    category: "Core Research",
    description: "Synthetic hexapeptide with potent growth hormone-releasing and cardioprotective properties.",
    applications: "Growth hormone studies, cardioprotective research, neuroprotection studies",
    formula: "C47H58N12O6",
    molecularWeight: "887.02 g/mol",
    storage: "Store at -20°C",
    featured: false
  }
];

// Specialty Blends
const specialtyBlends = [
  {
    id: 101,
    name: "Ultimate Recovery Stack",
    description: "BPC-157 (5mg) + TB-500 (5mg) + MGF (2mg)",
    price: 189.00,
    savings: 38.00,
    category: "Specialty Blend",
    purity: "≥98% each component",
    applications: "Comprehensive tissue repair and recovery research"
  },
  {
    id: 102,
    name: "Metabolic Research Kit",
    description: "AOD-9604 (5mg) + HGH Fragment 176-191 (5mg)",
    price: 145.00,
    savings: 25.00,
    category: "Specialty Blend",
    purity: "≥99% each component",
    applications: "Comprehensive metabolic and lipolysis research"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [ageVerified, setAgeVerified] = useState(false);
  const [showAgeVerification, setShowAgeVerification] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);

  // Age verification check
  useEffect(() => {
    const verified = localStorage.getItem('ageVerified');
    if (verified === 'true') {
      setAgeVerified(true);
      setShowAgeVerification(false);
    }
  }, []);

  const handleAgeVerification = (isOver21) => {
    if (isOver21) {
      setAgeVerified(true);
      setShowAgeVerification(false);
      localStorage.setItem('ageVerified', 'true');
    } else {
      alert('You must be 21 or older to access this site.');
    }
  };

  // Cart functions
  const addToCart = (product, size) => {
    const cartItem = {
      id: size.id,
      name: product.name,
      size: size.size,
      price: size.price,
      quantity: 1,
      productId: product.id
    };

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === cartItem.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === cartItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, cartItem];
    });
  };

  const addBlendToCart = (blend) => {
    const cartItem = {
      id: `blend-${blend.id}`,
      name: blend.name,
      size: "Complete Kit",
      price: blend.price,
      quantity: 1,
      productId: blend.id,
      isBlend: true
    };

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === cartItem.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === cartItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, cartItem];
    });
  };

  const updateCartQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== id));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Checkout functions
  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = (orderData) => {
    setOrderData(orderData);
    setShowCheckout(false);
    setShowOrderConfirmation(true);
    setCart([]); // Clear cart after successful order
  };

  const handleCheckoutError = (error) => {
    console.error('Checkout error:', error);
    // Handle checkout error (could show error modal)
  };

  const handleCheckoutCancel = () => {
    setShowCheckout(false);
  };

  const handleOrderConfirmationClose = () => {
    setShowOrderConfirmation(false);
    setOrderData(null);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Age Verification Modal
  if (showAgeVerification) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <CardTitle className="text-xl">Age Verification Required</CardTitle>
            <CardDescription>
              You must be 21 years or older to access this website. Our products are for research use only.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>FOR RESEARCH USE ONLY</strong> - Not for human consumption
              </AlertDescription>
            </Alert>
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Are you 21 years of age or older?</p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => handleAgeVerification(true)} className="bg-green-600 hover:bg-green-700">
                  Yes, I am 21+
                </Button>
                <Button onClick={() => handleAgeVerification(false)} variant="outline">
                  No, I am under 21
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Header Component
  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center space-x-2 text-xl font-bold text-gray-900"
            >
              <Beaker className="w-8 h-8 text-blue-600" />
              <span>PeptideResearch Pro</span>
            </button>
          </div>

          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => setCurrentPage('home')}
              className={`${currentPage === 'home' ? 'text-blue-600' : 'text-gray-500'} hover:text-gray-900`}
            >
              Products
            </button>
            <button
              onClick={() => setCurrentPage('about')}
              className={`${currentPage === 'about' ? 'text-blue-600' : 'text-gray-500'} hover:text-gray-900`}
            >
              About
            </button>
            <button
              onClick={() => setCurrentPage('quality')}
              className={`${currentPage === 'quality' ? 'text-blue-600' : 'text-gray-500'} hover:text-gray-900`}
            >
              Quality
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className={`${currentPage === 'contact' ? 'text-blue-600' : 'text-gray-500'} hover:text-gray-900`}
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-400 hover:text-gray-500"
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartItemCount()}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-gray-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  // Product Card Component
  const ProductCard = ({ product }) => (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{product.name}</CardTitle>
            <CardDescription className="text-sm">{product.fullName}</CardDescription>
          </div>
          {product.featured && <Badge className="bg-blue-100 text-blue-800">Featured</Badge>}
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline">{product.purity}</Badge>
          <Badge variant="secondary">{product.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-gray-600 mb-4">{product.description}</p>
        <div className="space-y-2 text-xs text-gray-500">
          <p><strong>Applications:</strong> {product.applications}</p>
          <p><strong>Formula:</strong> {product.formula}</p>
          <p><strong>MW:</strong> {product.molecularWeight}</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
        {product.sizes.map((size) => (
          <div key={size.id} className="flex justify-between items-center w-full">
            <span className="font-medium">{size.size}</span>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg">${size.price.toFixed(2)}</span>
              <Button
                onClick={() => addToCart(product, size)}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        ))}
        <Button
          onClick={() => setSelectedProduct(product)}
          variant="outline"
          size="sm"
          className="w-full"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );

  // Specialty Blend Card Component
  const BlendCard = ({ blend }) => (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow border-2 border-blue-200">
      <CardHeader>
        <CardTitle className="text-lg text-blue-700">{blend.name}</CardTitle>
        <CardDescription>{blend.description}</CardDescription>
        <div className="flex items-center space-x-2">
          <Badge className="bg-green-100 text-green-800">Save ${blend.savings}</Badge>
          <Badge variant="outline">{blend.purity}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-gray-600 mb-4">{blend.applications}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <span className="font-bold text-xl text-blue-700">${blend.price.toFixed(2)}</span>
        <Button
          onClick={() => addBlendToCart(blend)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Add Bundle to Cart
        </Button>
      </CardFooter>
    </Card>
  );

  // Shopping Cart Component
  const ShoppingCart = () => (
    <div className={`fixed inset-0 z-50 ${isCartOpen ? 'block' : 'hidden'}`}>
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsCartOpen(false)} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">Shopping Cart</h2>
            <button onClick={() => setIsCartOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4">
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center mt-8">Your cart is empty</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 border rounded">
                    <div className="flex-grow">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.size}</p>
                      <p className="text-sm font-medium">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t p-4 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total: ${getCartTotal().toFixed(2)}</span>
              </div>
              {getCartTotal() >= 200 && (
                <div className="flex items-center text-green-600 text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Free shipping applied!
                </div>
              )}
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700" 
                size="lg"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Product Detail Modal
  const ProductDetail = () => (
    selectedProduct && (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setSelectedProduct(null)} />
        <Card className="relative w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{selectedProduct.name}</CardTitle>
                <CardDescription className="text-lg">{selectedProduct.fullName}</CardDescription>
              </div>
              <button onClick={() => setSelectedProduct(null)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{selectedProduct.purity}</Badge>
              <Badge variant="secondary">{selectedProduct.category}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>{selectedProduct.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Product Specifications</h4>
                <p><strong>Molecular Formula:</strong> {selectedProduct.formula}</p>
                <p><strong>Molecular Weight:</strong> {selectedProduct.molecularWeight}</p>
                <p><strong>Purity:</strong> {selectedProduct.purity}</p>
                <p><strong>Storage:</strong> {selectedProduct.storage}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Research Applications</h4>
                <p>{selectedProduct.applications}</p>
              </div>
            </div>

            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>FOR RESEARCH USE ONLY</strong> - This product is intended solely for laboratory research and scientific investigation. Not for human consumption or therapeutic use.
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <h4 className="font-semibold">Available Sizes</h4>
              {selectedProduct.sizes.map((size) => (
                <div key={size.id} className="flex justify-between items-center p-3 border rounded">
                  <span className="font-medium">{size.size}</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-lg">${size.price.toFixed(2)}</span>
                    <Button
                      onClick={() => {
                        addToCart(selectedProduct, size);
                        setSelectedProduct(null);
                      }}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  );

  // Main Content Pages
  const HomePage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 mb-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Premium Research Peptides</h1>
          <p className="text-xl mb-6">
            High-purity peptides for scientific research with comprehensive testing and documentation.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              <span>99%+ Purity</span>
            </div>
            <div className="flex items-center">
              <Award className="w-5 h-5 mr-2" />
              <span>cGMP Certified</span>
            </div>
            <div className="flex items-center">
              <Truck className="w-5 h-5 mr-2" />
              <span>Free Shipping $200+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <Alert className="mb-8 border-red-200 bg-red-50">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>IMPORTANT:</strong> All products are for research use only. Not intended for human consumption, therapeutic use, or any clinical applications. Customers must be qualified researchers with appropriate laboratory facilities.
        </AlertDescription>
      </Alert>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search peptides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Featured Products */}
      {searchTerm === '' && selectedCategory === 'All' && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.filter(p => p.featured).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Specialty Blends */}
      {searchTerm === '' && selectedCategory === 'All' && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Specialty Research Blends</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialtyBlends.map(blend => (
              <BlendCard key={blend.id} blend={blend} />
            ))}
          </div>
        </div>
      )}

      {/* All Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">
          {searchTerm || selectedCategory !== 'All' ? 'Search Results' : 'All Products'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 py-8">No products found matching your criteria.</p>
        )}
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">About PeptideResearch Pro</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            PeptideResearch Pro is dedicated to providing the highest quality research peptides to the scientific community. 
            We understand the critical importance of purity and consistency in research applications, which is why we maintain 
            the strictest quality standards in the industry.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Quality Commitment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-blue-600" />
                  99%+ Purity Guarantee
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  All peptides undergo rigorous HPLC and Mass Spectrometry testing to ensure minimum 99% purity.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-blue-600" />
                  cGMP Manufacturing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Manufactured in WHO/GMP and ISO 9001:2015 certified facilities with full documentation.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Research Applications</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our peptides are designed exclusively for legitimate scientific research applications including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Tissue repair and regeneration studies</li>
            <li>Metabolic and endocrine research</li>
            <li>Cellular biology and biochemistry</li>
            <li>Pharmacological research and development</li>
            <li>Academic and institutional research projects</li>
          </ul>
        </section>

        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Important Notice:</strong> All products are intended solely for research use by qualified researchers 
            in appropriate laboratory settings. Not for human consumption or therapeutic use.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );

  const QualityPage = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Quality Assurance</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Testing Protocols</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>HPLC Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  High-Performance Liquid Chromatography for purity verification and impurity profiling.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Mass Spectrometry</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Molecular weight confirmation and structural verification of peptide sequences.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Amino Acid Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Complete amino acid composition analysis for sequence verification.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Endotoxin Testing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Bacterial endotoxin testing to ensure product safety and purity.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Certificates of Analysis</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every product shipment includes a comprehensive Certificate of Analysis (COA) containing:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Batch-specific purity results (HPLC chromatogram)</li>
            <li>Molecular weight confirmation (MS spectrum)</li>
            <li>Amino acid sequence verification</li>
            <li>Endotoxin levels (LAL test results)</li>
            <li>Storage and handling recommendations</li>
            <li>Expiration dating and stability data</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Storage Guidelines</h2>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-semibold mb-3">Proper Storage Conditions:</h3>
            <ul className="space-y-2 text-sm">
              <li><strong>Lyophilized peptides:</strong> Store at -20°C for long-term stability (2+ years)</li>
              <li><strong>Reconstituted solutions:</strong> Use within 30 days when stored at 4°C</li>
              <li><strong>Reconstitution:</strong> Use bacteriostatic water for multi-use vials</li>
              <li><strong>Handling:</strong> Avoid repeated freeze-thaw cycles</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Contact Us</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Technical Support</h3>
                <p className="text-sm text-gray-600">
                  For research applications, reconstitution protocols, and technical questions.
                </p>
                <p className="text-sm font-medium mt-2">support@peptideresearchpro.com</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Order Support</h3>
                <p className="text-sm text-gray-600">
                  For order status, shipping information, and account management.
                </p>
                <p className="text-sm font-medium mt-2">orders@peptideresearchpro.com</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Quality Assurance</h3>
                <p className="text-sm text-gray-600">
                  For COA requests, quality issues, and product documentation.
                </p>
                <p className="text-sm font-medium mt-2">quality@peptideresearchpro.com</p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-4">Send a Message</h2>
          <Card>
            <CardContent className="p-6">
              <form className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" type="text" required />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required />
                </div>
                <div>
                  <Label htmlFor="institution">Institution/Organization</Label>
                  <Input id="institution" type="text" />
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" type="text" required />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={4} required />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Shipping Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-4 text-center">
              <Truck className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold">Standard Shipping</h3>
              <p className="text-sm text-gray-600">3-5 business days - $15.00</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Truck className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold">Express Shipping</h3>
              <p className="text-sm text-gray-600">1-2 business days - $35.00</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-semibold">Free Shipping</h3>
              <p className="text-sm text-gray-600">Orders over $200</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  // Footer Component
  const Footer = () => (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Beaker className="w-6 h-6" />
              <span className="text-lg font-bold">PeptideResearch Pro</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium research peptides for scientific applications with guaranteed purity and quality.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Core Research Peptides</li>
              <li>Metabolic Research</li>
              <li>Specialty Blends</li>
              <li>Custom Synthesis</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Technical Support</li>
              <li>Order Tracking</li>
              <li>Quality Documentation</li>
              <li>Research Protocols</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Research Use Only</li>
              <li>Compliance</li>
            </ul>
          </div>
        </div>
        
        <Separator className="my-8 bg-gray-700" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 PeptideResearch Pro. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0">
            FOR RESEARCH USE ONLY - NOT FOR HUMAN CONSUMPTION
          </p>
        </div>
      </div>
    </footer>
  );

  // Main App Render
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'quality' && <QualityPage />}
      {currentPage === 'contact' && <ContactPage />}
      
      <Footer />
      <ShoppingCart />
      <ProductDetail />
      
      {/* Stripe Checkout */}
      {showCheckout && (
        <StripeCheckout
          cart={cart}
          total={getCartTotal()}
          onSuccess={handleCheckoutSuccess}
          onError={handleCheckoutError}
          onCancel={handleCheckoutCancel}
        />
      )}
      
      {/* Order Confirmation */}
      {showOrderConfirmation && orderData && (
        <OrderConfirmation
          orderData={orderData}
          onClose={handleOrderConfirmationClose}
        />
      )}
    </div>
  );
}

export default App;

