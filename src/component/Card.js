import { Component } from "react";
import pic from "../images/pic.jpeg";

export default class Card extends Component {
  state = {
    firstName: "Tez",
    lastName: "Singh",
    phone: "+91 3857465",
    email: "rjj@gmail.com",
    isFavorite: false,
  };
  // const [this.state, setthis.state] = React.useState({
  //     firstName: "",
  //     lastName: "",
  //     phone: "+91 3857465",
  //     email:"rjj@gmail.com",
  //     isFavorite:false
  // })
  handleFavorite = () => {
    this.setState((preData) => ({
      // ...preData,                         //no need to spread preDta in class component
      isFavorite: !preData.isFavorite,
    }));
  };
  render() {
    let favRes = this.state.isFavorite ? "Liked" : "NotLiked";
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "wheat",
          color: "black",
          width: "400px",
          height: "500px",
          borderRadius:"10px"
        }}
      >
        <p onClick={this.handleFavorite}>{favRes}</p>
        <img
          style={{ width: "100px", height: "100px", borderRadius: "50%" }}
          src={pic}
          alt="userPhoto"
        />
        <h2>
          {this.state.firstName} {this.state.lastName}
        </h2>
        <p>{this.state.email}</p>
        <p>{this.state.phone}</p>
      </div>
    );
  }
}
