import React from 'react';
import './FeaturedArticles.css';
const articles = [
  {
    id: 1,
    title: "The Art of Urban Gardening",
    description: "Tips and tricks to grow lush plants in small city spaces",
    rating: 4.7,
    author: "Emily Carter",
    image: "garden.jpg"  
  },
  {
    id: 2,
    title: "Exploring the Wonders of the Deep Sea",
    description: "A fascinating journey into the mysteries of ocean life.",
    rating: 4.9,
    author: "Michael Reynolds",
    image: "sea.webp"
  },
  {
    id: 3,
    title: "Mastering the Art of French Cooking",
    description: "Classic techniques to elevate your culinary skills at home",
    rating: 5.0,
    author: "Sophie Dubois",
    image: "cook.webp"
  }
];
const FeaturedArticles = () => (
  <div className="a-section">
    <h2 className="a-title">Featured Articles</h2>
    <div className="a-container">
      {articles.map(article => (
        <div key={article.id} className="a-card">
          <div className="a-placeholder">
            {article.image ? <img src={article.image} alt={article.title} /> : "Image"}
          </div>
          <div className="a-title">{article.title}</div>
          <div className="a-subtitle">Description</div>
          <div className="a-description">{article.description}</div>
          <div className="a-divider"></div>
          <div className="a-footer">
            <span className="a-rating">★{article.rating}</span>
            <span className="a-author">{article.author}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="a-button-container">
      <button className="a-button">See all articles</button>
    </div>
  </div>
);

export default FeaturedArticles;
