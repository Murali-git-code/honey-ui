import React, { Component } from "react";
import "./Navbar.css";

class Navbar extends Component {
  render() {
    return (
      <nav className="navbar">
        <div className="logo">NEW ZEALAND HONEY CO.</div>
        <ul className="nav-links">
          <li>Shop</li>
          <li>Explore</li>
          <li>About</li>
          <li>Rewards</li>
          <li>Contact</li>
        </ul>
        <div className="nav-icons">
          <span>🔍</span>
          <span>🛒</span>
        </div>
      </nav>
    );
  }
}

export default Navbar;
