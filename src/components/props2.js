import React,{Component} from 'react';
// class Temp2 extends Component{
//     render(){
//         return(
//             <h1>Welcome {this.props.name},DOb{this.props.born}</h1>
//         )
//     }
// }
//Destructuring Props
class Temp2 extends Component{
    render(){
        const {name,born}=this.props 
        return (
            <h1>Welcome {name}-Dob:{born}</h1>
        )
    }
}
export default Temp2