import React from 'react';
import './Footer.css';
const socialIcons = [
  { name: "facebook", icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg" },
  { name: "twitter",icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/twitter.svg" },
  { name: "instagram", icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg" }
];
const Footer=()=>(
  <footer className="f"> 
    <div className="f-signup">
      <span>SIGN UP FOR OUR DAILY INSIDER</span>
      <input type="email" placeholder="Enter your email" className="f-input" />
      <button className="f-button">Subscribe</button>
    </div> 
    <div className="f-menus"> 
      <div>
        <div className="f-menu-title">Explore</div>
        <div>Home</div>
        <div>Questions</div>
        <div>Articles</div>
        <div>Tutorials</div>
      </div> 
      <div>
        <div className="f-menu-title">Support</div>
        <div>FAQs</div>
        <div>Help</div>
        <div>Contact Us</div>
      </div> 
      <div>
        <div className="f-menu-title">Stay connected</div>
        <div className="f-social">
          {socialIcons.map(i=>(
            <a key={i.name} href={i.url} target="_blank" rel="noopener noreferrer" className="f-social-icon">
              <img src={i.icon} alt={i.name} />
            </a>
          ))}
        </div>
      </div>
    </div> 
    <div className="f-bottom-title">DEV@Deakin 2022</div>
    <div className="f-bottom-links">
      <span>Privacy Policy</span>
      <span>Terms</span>
      <span>Code of Conduct</span>
    </div>
  </footer>
);
export default Footer;
//icons are from https://simpleicons.org/ and served through jsDelivr CDN. https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/ /

