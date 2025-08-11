import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [selectedVariants, setSelectedVariants] = useState({});
  const [imageError, setImageError] = useState(false);

  // Initialize selected variants with first available option
  useEffect(() => {
    const initialVariants = {};
    if (product.variants) {
      Object.keys(product.variants).forEach((key) => {
        if (product.variants[key] && product.variants[key].length > 0) {
          initialVariants[key] = product.variants[key][0];
        }
      });
      setSelectedVariants(initialVariants);
    }
  }, [product]);

  const handleVariantChange = (variantType, value) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [variantType]: value,
    }));
  };

  const handleAddToCart = () => {
    const productWithVariants = {
      ...product,
      selectedVariants,
    };
    dispatch(addCart(productWithVariants));
    toast.success("Added to cart!");
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const isOutOfStock = product.quantity <= 0;

  // Determine which image to use
  const imageSrc =
    imageError && product.fallbackImage ? product.fallbackImage : product.image;

  return (
    <div
      className={`product-card ${
        isOutOfStock ? "product-card--out-of-stock" : ""
      }`}
    >
      <div className="product-card__image-container">
        <img
          src={imageSrc}
          alt={product.name || product.title}
          className="product-card__image"
          onError={handleImageError}
        />
        {product.discountRate > 0 && (
          <div className="product-card__badge">-{product.discountRate}%</div>
        )}
        {isOutOfStock && (
          <div className="product-card__out-of-stock-overlay">
            <div className="product-card__out-of-stock-badge">
              <i className="fa fa-times-circle"></i>
              <span>Out of Stock</span>
            </div>
          </div>
        )}
      </div>

      <div className="product-card__content">
        <h3 className="product-card__title">{product.name || product.title}</h3>

        <div className="product-card__price-container">
          {product.discountRate > 0 ? (
            <>
              <span className="product-card__price product-card__price--original">
                ${product.price}
              </span>
              <span className="product-card__price product-card__price--discounted">
                ${(product.price * (1 - product.discountRate / 100)).toFixed(2)}
              </span>
            </>
          ) : (
            <span className="product-card__price">${product.price}</span>
          )}
        </div>

        {product.averageRating && (
          <div className="product-card__rating">
            <span className="product-card__rating-stars">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`fa fa-star ${
                    i < Math.floor(product.averageRating) ? "filled" : ""
                  }`}
                />
              ))}
            </span>
            <span className="product-card__rating-text">
              ({product.totalRatingUsers || 0} reviews)
            </span>
          </div>
        )}

        {/* Variant Selection */}
        {product.variants && Object.keys(product.variants).length > 0 && (
          <div className="product-card__variants">
            {Object.entries(product.variants).map(
              ([variantType, options]) =>
                Array.isArray(options) &&
                options.length > 0 && (
                  <div key={variantType} className="product-card__variant">
                    <label className="product-card__variant-label">
                      {variantType.charAt(0).toUpperCase() +
                        variantType.slice(1)}
                      :
                    </label>
                    {options.length > 1 ? (
                      <select
                        className="product-card__variant-select"
                        value={selectedVariants[variantType] || ""}
                        onChange={(e) =>
                          handleVariantChange(variantType, e.target.value)
                        }
                        disabled={isOutOfStock}
                      >
                        {options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="product-card__variant-single">
                        {options[0]}
                      </span>
                    )}
                  </div>
                )
            )}
          </div>
        )}

        {/* Stock Status */}
        {!isOutOfStock && product.quantity <= 5 && (
          <div className="product-card__stock-warning">
            Only {product.quantity} left in stock!
          </div>
        )}

        {isOutOfStock && (
          <div className="product-card__stock-status">
            <i className="fa fa-exclamation-triangle"></i>
            <span>Currently Unavailable</span>
          </div>
        )}

        <div className="product-card__actions">
          <Link
            to={`/product/${product.id}`}
            className="product-card__btn product-card__btn--secondary"
          >
            View Details
          </Link>
          <button
            className={`product-card__btn product-card__btn--primary ${
              isOutOfStock ? "product-card__btn--disabled" : ""
            }`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? (
              <>
                <i className="fa fa-ban"></i>
                Out of Stock
              </>
            ) : (
              <>
                <i className="fa fa-shopping-cart"></i>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
