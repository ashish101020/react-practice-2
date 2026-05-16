import { Component } from "react";

export default class DidUpdate extends Component{
    state = JSON.parse(localStorage.getItem("userData")) || {
        firstname: "",
        lastname: "",
    }

    componentDidMount(){
        console.log('DidMount');
        console.log(JSON.parse(localStorage.getItem("userData")));        
    }

    componentDidUpdate(){
        // console.log('DidUpdate');
        localStorage.setItem("userData", JSON.stringify(this.state));    
    }
    handleChange = (e) => {
        e.preventDefault();
        this.setState({
            [e.target.name]: e.target.value
        })
    }
    render(){
        console.log('render');
        
        return (
            <form style={{display:"flex", flexDirection:"column", gap:"10px"}}>
                <input type="text" placeholder="firstname" onChange={this.handleChange} name="firstname" value={this.state.firstname} />            
                <input type="text" placeholder="lastname" onChange={this.handleChange} name="lastname" value={this.state.lastname} />            
            </form>
        )
    }
}