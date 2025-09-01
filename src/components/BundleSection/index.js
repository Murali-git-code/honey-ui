import React, { Component } from "react";
import "./BundleSection.css";

class BundleSection extends Component {
  render() {
    return (
      <div className="bundle">
        <h4>Beauty Bundle</h4>
        <p>UMF™ 20+ | UMF™ 24+ | Wooden Spoon</p>
        <p>
          <span className="old-price">$478.88</span>{" "}
          <span className="new-price">$430.88</span> Save 10%
        </p>
        <button className="bundle-btn">ADD BUNDLE TO CART</button>
      </div>
    );
  }
}

export default BundleSection;
