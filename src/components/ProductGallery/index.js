import React, { Component } from "react";
import "./ProductGallery.css";

class ProductGallery extends Component {
  render() {
    return (
      <div className="gallery">
        <div className="main-image">
          <img src="/images/honey-main.png" alt="Manuka Honey" />
        </div>
        <div className="thumbnails">
          <img src="/images/thumb1.png" alt="thumb" />
          <img src="/images/thumb2.png" alt="thumb" />
          <img src="/images/thumb3.png" alt="thumb" />
        </div>
      </div>
    );
  }
}

export default ProductGallery;
