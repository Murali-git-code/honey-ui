import React, { Component } from "react";
import "./QuantitySelector.css";

class QuantitySelector extends Component {
  constructor(props) {
    super(props);
    this.state = { qty: 1 };
  }

  increase = () => this.setState({ qty: this.state.qty + 1 });
  decrease = () =>
    this.setState({ qty: this.state.qty > 1 ? this.state.qty - 1 : 1 });

  render() {
    return (
      <div className="quantity-selector">
        <button onClick={this.decrease}>-</button>
        <span>{this.state.qty}</span>
        <button onClick={this.increase}>+</button>
      </div>
    );
  }
}

export default QuantitySelector;
