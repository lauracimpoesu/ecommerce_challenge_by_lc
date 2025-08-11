import React from "react";
import { Navbar, Footer, ProductCard } from "../components";
import { enhancedProducts } from "../data/enhancedProducts";
import "./ProductCardDemo.css";

const ProductCardDemo = () => {
  return (
    <>
      <Navbar />
      <div className="demo-container">
        <div className="demo-header">
          <h1>Product Card Component Demo</h1>
          <p>
            Showcasing responsive design, variant selection, and stock status
            handling
          </p>
        </div>

        <div className="demo-section">
          <h2>In Stock Products</h2>
          <div className="products-grid">
            {enhancedProducts
              .filter((p) => p.quantity > 5)
              .slice(0, 3)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>

        <div className="demo-section">
          <h2>Low Stock Products (≤ 5 items)</h2>
          <div className="products-grid">
            {enhancedProducts
              .filter((p) => p.quantity > 0 && p.quantity <= 5)
              .slice(0, 3)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>

        <div className="demo-section">
          <h2>Out of Stock Products</h2>
          <div className="products-grid">
            {enhancedProducts
              .filter((p) => p.quantity === 0)
              .slice(0, 3)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>

        <div className="demo-section">
          <h2>Products with Discounts</h2>
          <div className="products-grid">
            {enhancedProducts
              .filter((p) => p.discountRate > 0)
              .slice(0, 3)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>

        <div className="demo-section">
          <h2>All Products Grid</h2>
          <div className="products-grid">
            {enhancedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div className="demo-features">
          <h2>Component Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🎨 Modern Design</h3>
              <p>Clean, modern UI with hover effects and smooth transitions</p>
            </div>
            <div className="feature-card">
              <h3>📱 Responsive</h3>
              <p>
                Fully responsive design that works on mobile, tablet, and
                desktop
              </p>
            </div>
            <div className="feature-card">
              <h3>🔄 Variant Selection</h3>
              <p>
                Dynamic dropdown for multiple variants, labels for single
                options
              </p>
            </div>
            <div className="feature-card">
              <h3>📦 Stock Management</h3>
              <p>Shows stock status, disables buttons when out of stock</p>
            </div>
            <div className="feature-card">
              <h3>⭐ Ratings & Reviews</h3>
              <p>Displays star ratings and review count when available</p>
            </div>
            <div className="feature-card">
              <h3>🏷️ Discount Badges</h3>
              <p>Shows discount percentage and original vs discounted prices</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductCardDemo;
