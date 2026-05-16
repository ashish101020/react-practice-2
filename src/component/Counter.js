import { Component } from "react";

export default class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
    this.add = this.add.bind(this);
    this.subtract = this.subtract.bind(this);
  }
  // state = {
  //     count: 0,
  // }
  // add = () => {
  //     this.setState(prevState => ({
  //         count: this.state.count + 1
  //     }))
  // }
  // subtract = () => {
  //     this.setState(prevState => ({
  //         count: this.state.count - 1
  //     }))
  // }
  add() {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  }
  subtract() {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  }
  render() {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
        }}
      >
        <p
          onClick={this.subtract}
          style={{
            width: "40px",
            height: "40px",
            padding: "10px",
            borderRadius: "50%",
            backgroundColor: "white",
          }}
        >
          -
        </p>
        <h2
          style={{
            width: "80px",
            height: "80px",
            padding: "20px",
            borderRadius: "50%",
            backgroundColor: "white",
          }}
        >
          {this.state.count}
        </h2>
        <p
          onClick={this.add}
          style={{
            width: "40px",
            height: "40px",
            padding: "10px",
            borderRadius: "50%",
            backgroundColor: "white",
          }}
        >
          +
        </p>
      </div>
    );
  }
}
