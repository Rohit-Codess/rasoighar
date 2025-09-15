import React from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';
import Categories from '../components/Categories';
import ProductList from '../components/ProductList';
import Footer from '../components/Footer';
// import BottomNavigation from '../components/BottomNavigation';
import products from '../data/products';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pb-16 md:pb-0">
        <Banner />
        <Categories />
        <ProductList products={products} />
      </main>
      {/* <BottomNavigation /> */}
      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
};

export default Home;