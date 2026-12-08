import React, { Component } from 'react';
import './Counter.css';

class Counter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 5
        };
    }

    incrementCount = () => {
        this.setState(previous => ({
            count: previous.count + 1
        }));
    }
  
    render() {
        return (
            <div className="counter">
                <p className="counter__value">{this.state.count}</p>
                <button className="counter__button" onClick={this.incrementCount}>
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;