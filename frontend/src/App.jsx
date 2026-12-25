import React from 'react';
import './App.css';
import NavBar from './components/Navbar/navbar.jsx'
import { Banner } from './components/Banner/banner.jsx';
import Categories from './components/Categories/index.jsx';
import ProductList from './components/ProductList.jsx';
import Data from "./data.json";

const App = () => {
  return (
    <div>
      <header>
        <NavBar />
        <Banner />
        </header>
      <main>
        <Categories/>
        <ProductList heading= "Top Deals Now" products= {Data.deals} />
        <ProductList heading= "All Products" products= {Data.allProducts} />

      </main>
    </div>
  );
}

export default App;
