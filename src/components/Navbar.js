import React from 'react';
import './Navbar.css'; 
const Navbar = () => (
  <div className="n">
    <span className="n">DEV@Deakin</span>
    <input 
      type="text" 
      placeholder="Search..." 
      className="n-search"
    />
    <span className="n-link">Post</span>
    <span className="n-link">Login</span>
  </div>
);
export default Navbar;
