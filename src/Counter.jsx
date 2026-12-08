import React, { Component } from 'react';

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
                <p>{this.state.count}</p>
                <button onClick={this.incrementCount}>
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;