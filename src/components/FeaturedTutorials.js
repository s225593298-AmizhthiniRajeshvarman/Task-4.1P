import React from 'react';
import './FeaturedTutorials.css';

const tutorials= [
  {
    id: 1,
    title: "Basic Photography Techniques",
    description: "Learn to capture stunning photos with simple camera settings and composition",
    rating: 4.8,
    username: "photoGuru",
    image:"photo.jpg"
  },
  {
    id: 2,
    title: "Introduction to Yoga for Beginners",
    description: "Step-by-step guide to starting yoga practice for flexibility and relaxation",
    rating: 4.9,
    username: "yogaWithAmy",
    image: "yoga.jpg"
  },
  {
    id: 3,
    title: "How to Build a Wooden Bookshelf",
    description: "Easy DIY woodworking project to create a stylish bookshelf for your home",
    rating: 5.0,
    username: "woodcraftPro",
    image: "wood.webp"
  }
];

const FeaturedTutorials = () => (
  <div className="t-section">
    <h2 className="t-title">Featured Tutorials</h2>
    <div className="t-container">
      {tutorials.map(tutorial => (
        <div key={tutorial.id} className="t-card">
          <div className="t-placeholder">
            {tutorial.image ? <img src={tutorial.image} alt={tutorial.title} /> : "Image"}
          </div>
          <div className="t-title">{tutorial.title}</div>
          <div className="t-subtitle">Description</div>
          <div className="t-description">{tutorial.description}</div>
          <div className="t-divider"></div>
          <div className="t-footer">
            <span className="t-rating">★{tutorial.rating}</span>
            <span className="t-username">{tutorial.username}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="t-button-container">
      <button className="t-button">See all tutorials</button>
    </div>
  </div>
);

export default FeaturedTutorials;
