import { useState, useEffect, useMemo, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { WhatsAppFloat } from '@/components/whatsapp-float';
// import { HeroSection } from '@/components/hero-section';
import WatchAndShop from '@/components/WatchAndShop';
// import { ShopByBudgetSection } from '@/components/shop-by-budget-section';
import { ArrowRight, Crown, Diamond, Gem, Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import type { Product, Currency, HomeSectionWithItems } from '@shared/schema';

import bridalCollectionsImage from '@assets/bridal_new.png';
import newArrivalsBackground from '@assets/image_1756713608055.png';
import newArrivalsBackgroundNew from '@assets/new_arrivals_bg.png';

// Ultra-Premium Royal Secondary Home Page Component
function RoyalSecondaryHomePage({ 
  allProducts, 
  selectedCurrency,
  homeSections 
}: { 
  allProducts: Product[];
  selectedCurrency: Currency;
  homeSections?: HomeSectionWithItems[];
}) {
  // Get products specifically added to secondary home page
  const secondaryHomeSection = useMemo(() => 
    homeSections?.find(section => 
      section.title === 'Secondary Home Page' && section.layoutType === 'royal'
    ), 
    [homeSections]
  );

  const secondaryPageProducts = useMemo(() => 
    secondaryHomeSection?.items?.map(item => item.product) || [], 
    [secondaryHomeSection]
  );

  // Fallback to featured products if no secondary page products are configured
  const featuredProducts = useMemo(() => 
    secondaryPageProducts.length > 0 ? 
      secondaryPageProducts.slice(0, 12) : 
      allProducts.filter(product => product.isFeatured).slice(0, 12), 
    [secondaryPageProducts, allProducts]
  );

  const newArrivals = useMemo(() => 
    secondaryPageProducts.length > 0 ? 
      secondaryPageProducts.filter(product => product.isNewArrival).slice(0, 8) :
      allProducts.filter(product => product.isNewArrival).slice(0, 8), 
    [secondaryPageProducts, allProducts]
  );

  const goldProducts = useMemo(() => 
    secondaryPageProducts.length > 0 ?
      secondaryPageProducts.filter(product => product.metalType === 'GOLD').slice(0, 6) :
      allProducts.filter(product => product.metalType === 'GOLD').slice(0, 6), 
    [secondaryPageProducts, allProducts]
  );

  const diamondProducts = useMemo(() => 
    secondaryPageProducts.length > 0 ?
      secondaryPageProducts.filter(product => product.metalType === 'DIAMOND').slice(0, 6) :
      allProducts.filter(product => product.metalType === 'DIAMOND').slice(0, 6), 
    [secondaryPageProducts, allProducts]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Header />
      
      {/* Royal Black & Gold Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Luxurious Dark Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          {/* Royal Golden Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-gray-900/60 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-600/5 to-transparent"></div>
          
          {/* Floating Golden Elements */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={`golden-float-${i}`}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  x: [0, Math.random() * 40 - 20, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.4, 1],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 6 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 5,
                  ease: "easeInOut",
                }}
              >
                {i % 4 === 0 ? (
                  <Diamond className="w-4 h-4 text-yellow-400 opacity-70" />
                ) : i % 4 === 1 ? (
                  <Crown className="w-3 h-3 text-amber-400 opacity-80" />
                ) : i % 4 === 2 ? (
                  <Gem className="w-3 h-3 text-yellow-500 opacity-60" />
                ) : (
                  <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full opacity-70"></div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Royal Golden Light Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/5 w-96 h-96 bg-gradient-to-br from-yellow-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/5 w-[500px] h-[500px] bg-gradient-to-bl from-amber-500/15 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-yellow-400/10 to-amber-400/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Royal Golden Content */}
        <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="mb-20"
          >
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
                filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="inline-block mb-12"
            >
              <div className="relative">
                <Crown className="h-28 w-28 mx-auto text-yellow-400 drop-shadow-2xl filter" />
                <div className="absolute inset-0 h-28 w-28 mx-auto bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <div className="absolute inset-0 h-28 w-28 mx-auto bg-yellow-400/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
              </div>
            </motion.div>
            
            <h1 className="text-7xl sm:text-9xl lg:text-[12rem] font-bold mb-12 bg-gradient-to-r from-yellow-300 via-yellow-400 via-amber-400 via-yellow-500 to-yellow-300 bg-clip-text text-transparent drop-shadow-2xl" 
                style={{ fontFamily: 'Cormorant Garamond, serif', lineHeight: '0.85', letterSpacing: '-0.03em' }}>
              Palaniappa
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.5 }}
              className="mb-8"
            >
              <p className="text-4xl sm:text-5xl bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent font-bold tracking-widest" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                ROYAL COLLECTION
              </p>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.7 }}
              className="text-2xl sm:text-3xl text-gray-200 mb-20 max-w-6xl mx-auto font-light leading-relaxed"
            >
              Immerse yourself in the pinnacle of luxury jewelry craftsmanship, where every piece tells a story of excellence. 
              <span className="text-yellow-300 font-medium bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent"> Behold the epitome of royal elegance.</span>
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-10 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              <Button 
                className="bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-500 hover:from-yellow-400 hover:via-amber-400 hover:to-yellow-400 text-black font-bold px-14 py-7 text-2xl rounded-full shadow-2xl transform transition-all duration-300 hover:shadow-yellow-500/50 group border-2 border-yellow-400"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
              >
                <Crown className="h-7 w-7 mr-4 group-hover:animate-bounce group-hover:scale-125 transition-all" />
                Explore Royal Treasury
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              <Button 
                variant="outline"
                className="border-3 border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black font-bold px-14 py-7 text-2xl rounded-full bg-black/40 backdrop-blur-xl transform transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/60 group"
                onClick={() => window.location.href = '/collections'}
              >
                <Gem className="h-7 w-7 mr-4 group-hover:rotate-180 group-hover:scale-125 transition-all duration-500" />
                View All Treasures
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Royal Curated Collection - Single Unified Section */}
      {(featuredProducts.length > 0 || goldProducts.length > 0 || diamondProducts.length > 0 || newArrivals.length > 0) && (
        <section className="py-24 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden min-h-screen">
          {/* Elegant Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/5 via-transparent to-amber-600/5"></div>
            <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
            
            {/* Subtle floating particles */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={`elegant-float-${i}`}
                  className="absolute w-1 h-1 bg-yellow-400/30 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.1, 0.5, 0.1],
                  }}
                  transition={{
                    duration: 8 + Math.random() * 4,
                    repeat: Infinity,
                    delay: Math.random() * 6,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.5 }}
              className="text-center mb-20"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 3, -3, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 12, 
                  repeat: Infinity, 
                  ease: "easeInOut"
                }}
                className="inline-block mb-10"
              >
                <Crown className="h-20 w-20 mx-auto text-yellow-400 drop-shadow-2xl filter" />
              </motion.div>
              
              <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-transparent bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-300 bg-clip-text mb-10" 
                  style={{ fontFamily: 'Cormorant Garamond, serif', lineHeight: '0.9' }}>
                Curated Excellence
              </h2>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="mb-8"
              >
                <div className="flex items-center justify-center">
                  <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent w-40"></div>
                  <div className="mx-8 px-6 py-3 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-full border border-yellow-400/20 backdrop-blur-sm">
                    <p className="text-yellow-300 text-lg font-medium tracking-wider uppercase">
                      Handpicked Masterpieces
                    </p>
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent w-40"></div>
                </div>
              </motion.div>
              
              <p className="text-2xl sm:text-3xl text-gray-300 max-w-5xl mx-auto font-light leading-relaxed">
                Discover our most exceptional pieces, <span className="text-yellow-300 font-medium">each telling a unique story</span> 
                <br className="hidden sm:block" />of craftsmanship and timeless beauty
              </p>
            </motion.div>
            
            {/* Single Elegant Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {[...featuredProducts, ...goldProducts, ...diamondProducts, ...newArrivals]
                .filter((product, index, self) => 
                  index === self.findIndex(p => p.id === product.id) // Remove duplicates
                )
                .slice(0, 16) // Limit to 16 products for elegant layout
                .map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 60, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ 
                    duration: 1, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 120
                  }}
                  whileHover={{ 
                    y: -12,
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                  className="group"
                >
                  <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-2xl overflow-hidden border border-yellow-400/20 hover:border-yellow-400/60 transform transition-all duration-500 hover:shadow-yellow-500/20 hover:shadow-2xl">
                    {/* Elegant Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-amber-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                    
                    <div className="relative z-10">
                      <ProductCard
                        product={product}
                        currency={selectedCurrency}
                        showActions={true}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Elegant Call-to-Action */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-center mt-20"
            >
              <Button 
                className="bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-500 hover:from-yellow-400 hover:via-amber-400 hover:to-yellow-400 text-black font-bold px-12 py-6 text-xl rounded-full shadow-2xl transform transition-all duration-300 hover:shadow-yellow-500/50 group border border-yellow-400"
                onClick={() => window.location.href = '/collections'}
              >
                <Gem className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform" />
                Explore Complete Collection
              </Button>
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

// Regular Home Component (default home page)
function RegularHomePage({ 
  allProducts, 
  selectedCurrency 
}: { 
  allProducts: Product[];
  selectedCurrency: Currency;
}) {
  // Get products by category for regular home page
  const goldProducts = useMemo(() => 
    allProducts.filter(product => product.metalType === 'GOLD'), 
    [allProducts]
  );

  const silverProducts = useMemo(() => 
    allProducts.filter(product => product.metalType === 'SILVER'), 
    [allProducts]
  );

  const diamondProducts = useMemo(() => 
    allProducts.filter(product => product.metalType === 'DIAMOND'), 
    [allProducts]
  );

  const platinumProducts = useMemo(() => 
    allProducts.filter(product => product.metalType === 'PLATINUM'), 
    [allProducts]
  );

  const gemstoneProducts = useMemo(() => 
    allProducts.filter(product => product.metalType === 'GEMSTONE'), 
    [allProducts]
  );

  const pearlProducts = useMemo(() => 
    allProducts.filter(product => product.metalType === 'PEARL'), 
    [allProducts]
  );

  const otherProducts = useMemo(() => 
    allProducts.filter(product => 
      !['GOLD', 'SILVER', 'DIAMOND', 'PLATINUM', 'GEMSTONE', 'PEARL'].includes(product.metalType)
    ), 
    [allProducts]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Simple placeholder for now */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">Welcome to Palaniappa Jewellers</h1>
          <p className="text-xl text-gray-600 mb-8">Discover our exquisite collection of fine jewelry</p>
        </div>
      </section>

      {/* Gold Collection */}
      {goldProducts.length > 0 && (
        <section className="py-12" data-testid="section-gold-collection" style={{ background: 'linear-gradient(135deg, #fff9e6 0%, #ffeaa7 50%, #fdcb6e 100%)' }}>
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Gold Collection</h2>
              <p className="text-base text-gray-500 max-w-2xl mx-auto font-light">Timeless gold pieces for every occasion</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
              {goldProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currency={selectedCurrency}
                  showActions={false}
                />
              ))}
            </div>
            <div className="text-center">
              <Button 
                className="bg-white border border-gray-200 text-gray-600 px-6 py-2 text-sm font-light rounded hover:bg-gray-50 transition-colors duration-200" 
                onClick={() => window.location.href = '/collections?material=gold'}
              >
                View Gold Collection <ArrowRight className="ml-2 h-3 w-3" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Other sections... */}
      <WatchAndShop />
      
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

// Main Home Component
export default function Home() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('INR');

  // Fetch products
  const { data: allProducts = [] } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  // Fetch home sections for secondary home page
  const { data: homeSections = [] } = useQuery<HomeSectionWithItems[]>({
    queryKey: ['/api/home-sections/public'],
  });

  // Check if secondary home page is enabled
  const { data: secondaryHomePageSetting } = useQuery({
    queryKey: ['/api/settings/secondary_home_page_enabled'],
  });

  const isSecondaryPageEnabled = secondaryHomePageSetting?.value === 'true';

  // Conditionally render the appropriate home page
  if (isSecondaryPageEnabled) {
    return (
      <RoyalSecondaryHomePage 
        allProducts={allProducts} 
        selectedCurrency={selectedCurrency} 
        homeSections={homeSections}
      />
    );
  }

  return (
    <RegularHomePage 
      allProducts={allProducts} 
      selectedCurrency={selectedCurrency} 
    />
  );
}