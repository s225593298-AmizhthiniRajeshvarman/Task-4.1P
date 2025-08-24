import React from 'react';
import MainImage from './components/MainImage';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FeaturedArticles from './components/FeaturedArticles';
import FeaturedTutorials from './components/FeaturedTutorials'; 
import Footer from './components/Footer';
const HomePage = () => (
  <div style={{ padding: '20px' }}>
    <Navbar />
    <MainImage />
    <SearchBar />
    <FeaturedArticles />
    <FeaturedTutorials /> 
    <Footer />
    {/* Add ExploreMenu and Footer components as needed */}
  </div>
);

export default HomePage;
