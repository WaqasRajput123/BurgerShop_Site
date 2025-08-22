import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Satisfy Your Cravings</h1>
        <p className="hero-subtitle">Delicious, Juicy Burgers Made Fresh for You 🍔</p>
        <a href="#menu" className="hero-button">Explore Menu</a>
      </div>
      <div className="hero-image">
        <img src="https://i.imgur.com/IaUrttj.png" alt="Burger" />
      </div>
    </section>
  );
};

export default Hero;
