import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Cities from '../components/Cities';
import Leaderboard from '../components/Leaderboard';
import Footer from '../components/Footer';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Cities />
      <Leaderboard />
      <Footer />
    </div>
  );
};

export default Homepage;
