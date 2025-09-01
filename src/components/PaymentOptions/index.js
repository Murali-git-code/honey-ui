import React, { Component } from "react";
import "./PaymentOptions.css";

class PaymentOptions extends Component {
  render() {
    return (
      <div className="payment-options">
        <button className="one-time">One-time $55.88</button>
        <button className="subscribe">Subscribe & Save 20% $44.70</button>
      </div>
    );
  }
}

export default PaymentOptions;
