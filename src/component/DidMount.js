import { Component } from "react";

export default class DidMount extends Component {

  state = {
    Character: {},
    id: 1,
  };

  componentDidMount() {
    this.fetchCharacter();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.id !== this.state.id) {
      this.fetchCharacter();
    }
  }

  fetchCharacter = () => {
    fetch(`https://swapi.dev/api/people/${this.state.id}`)
      .then(res => res.json())
      .then(data => {
        this.setState({
          Character: data
        });
      });
  };

  prev = () => {
    this.setState((prevState) => ({
      id: prevState.id - 1
    }));
  };

  next = () => {
    this.setState((prevState) => ({
      id: prevState.id + 1
    }));
  };

  render() {
    console.log("render");

    return (
      <>
        <h1>DidMount</h1>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button onClick={this.prev}>-</button>
          <h2>{this.state.id}</h2>
          <button onClick={this.next}>+</button>
        </div>

        <h2>{this.state.Character.name}</h2>
      </>
    );
  }
}