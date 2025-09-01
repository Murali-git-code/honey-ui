import React, { Component } from "react";
import PaymentOptions from "../PaymentOptions";
import QuantitySelector from "../QuantitySelector";
import BundleSection from "../BundleSection";
import "./ProductDetails.css";

class ProductDetails extends Component {
  render() {
    return (
      <div className="product-details">
        <h2>Manuka Honey</h2>
        <h3>UMF™ 24+ MGO 1122+</h3>
        <p>⭐ 825 Reviews</p>

        <PaymentOptions />
        <QuantitySelector />
        
        <button className="add-to-cart">ADD TO CART</button>

        <BundleSection />
      </div>
    );
  }
}

export default ProductDetails;
