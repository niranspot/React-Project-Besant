import { Component } from "react";
interface propData {
    username: any
}
interface stateData {
    name: any,
    age: any
}

class Classcom extends Component<propData, stateData> {

    constructor(props:any) {
        super(props);
        this.state = {
            name: "Name",
                age: 20
        }
    }
    changestate =() => {
        // alert("Button Clicked");
        this.setState({
            name: "Niranjan",
            age: 21
        })
    }

    render() {
        return (
            <>  
            <h1>Class Component</h1>
            <p>{this.state.name} {this.state.age}</p>
            <p>{this.props.username}</p>
            <button className="btn btn-success" onClick={()=>this.changestate()}>Click me</button>
            </>
        );
    }   
}

export default Classcom;