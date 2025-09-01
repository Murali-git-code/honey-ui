// App.js
import React, { Component } from "react";
import Navbar from "./components/Navbar";
import ProductGallery from "./components/ProductGallery";
import ProductDetails from "./components/ProductDetails";
import Footer from "./components/Footer";
import "./App.css";

class App extends Component {
  render() {
    return (
      <div className="app-container">
        <Navbar />
        <main className="main-layout">
          <ProductGallery />
          <ProductDetails />
        </main>
        <Footer />
      </div>
    );
  }
}

export default App;
