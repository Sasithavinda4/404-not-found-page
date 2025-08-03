import React from 'react';
import './NotFound.css'; // Import NotFound.css

// Import Logo and Layout
import logo from '../assets/images/logo/bigmall-logo.png'; // Adjust the path
import HeaderOne from '../components/HeaderOne';
import FooterOne from '../components/FooterOne';
import BottomFooter from '../components/BottomFooter';
import ScrollToTop from 'react-scroll-to-top';
import ColorInit from '../helper/ColorInit';
import { CartProvider } from '../contexts/cartContext'; // Adjust the path if needed

const NotFound = () => {
  return (
    <CartProvider>
      <ScrollToTop smooth color="#ef253c" />
      <ColorInit color="bigmall" />
      <HeaderOne />

      <div className="not-found-page">
        <div className="not-found-overlay">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>Want some goods or anything? Get back to home.</p>
          <a href="/" className="home-button">Back to Home</a>
        </div>
      </div>

      <FooterOne />
      <BottomFooter />
    </CartProvider>
  );
};

export default NotFound;
