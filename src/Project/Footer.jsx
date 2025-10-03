import React from 'react';


const Footer = () => {
  return (
    <footer className="footer-container">
      {/* Footer Content Section */}
      <div className="footer-content">
        
        {/* Shop Info Section */}
        <div className="footer-left">
          <h3>Karlo Shop</h3>
          <p>
          Your one-stop shop for the best deals on clothing, electronics, and more!
</p>

        </div>
        
        {/* Removed Social Links Section */}
      </div>
      
      {/* Footer Bottom Section */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Karlo Shop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
