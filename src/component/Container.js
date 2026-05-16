import { Component } from "react";

export default class Container extends Component {
  constructor(){
    super()
    this.state = {
      goOut: "Yes"
    }
    this.toggleOut = this.toggleOut.bind(this)
  }
  // state = {
  //   goOut: "Yes",
  // };
  toggleOut() {
    this.setState(prevState => {
      return {
        goOut: prevState.goOut === "Yes" ? "No" : "Yes",
      };
    });
  };
  // toggleOut = () => {
  //   this.setState(prevState => {
  //     return {
  //       goOut: prevState.goOut === "Yes" ? "No" : "Yes",
  //     };
  //   });
  // };

  render() {
    return (
      <div onClick={this.toggleOut}>
        <h2>{this.state.goOut}</h2>
      </div>
    );
  }
}
