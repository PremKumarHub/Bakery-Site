import React from 'react';
import Header from '../Components/Header/Header';
import HeroSection from '../Components/HeroSection/HeroSection';
import CategoriesSection from '../Components/CategoriesSection/CategoriesSection';
import ProductCard from '../Components/ProductCard/ProductCard';
import FeaturedProduct from '../Components/FeaturedProduct/FeaturedProduct';
import Footer from '../Components/Footer/Footer';
import Cart from '../Components/Cart/Cart';
import Checkout from '../Components/Checkout/Checkout';

function Home() {
  return (
    <div>
      <Header />
      <HeroSection />
      <CategoriesSection />
      <ProductCard />
      <FeaturedProduct />
      <Cart />
      <Checkout />
      <Footer />
    </div>
  )
}

export default Home