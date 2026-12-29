import { useState } from "react";
import "./Product.css";

/**
 * کامپوننت محصول
 * همه محتوای این کامپوننت از بیرون و با props پر می‌شود:
 *   image       عکس محصول
 *   name        نام محصول
 *   price       قیمت محصول
 *   description توضیح محصول
 */
export default function Product({ image, name, price, description }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="product">
      <img className="product__image" src={image} alt={name} />

      <h3 className="product__name">{name}</h3>
      <span className="product__price">{price}</span>

      <p className="product__description">{description}</p>

      <button
        type="button"
        className={`product__like ${liked ? "liked" : ""}`}
        onClick={() => setLiked((previous) => !previous)}
        aria-label={`like ${name}`}
      >
        <svg viewBox="0 0 24 24" width="20" height="20">
          <path
            d="M12 20.5l-1.3-1.2C6 15 3 12.3 3 8.9 3 6.4 5 4.5 7.5 4.5c1.5 0 2.9.7 3.8 1.8L12 7l.7-.7c.9-1.1 2.3-1.8 3.8-1.8C19 4.5 21 6.4 21 8.9c0 3.4-3 6.1-7.7 10.4L12 20.5z"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      </button>
    </article>
  );
}
