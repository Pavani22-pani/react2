import React,{Component} from 'react'
class Greeting extends Component{
    constructor(props){
        super(props)
        this.state={
            isLoggedIn:true
        }
    }
    render(){
        // (1) Usig If-else
        // if(this.state.isLoggedIn){
        //     return(
        //         <div>welcome Pavani</div>
        //     )
        // }
        // else{
        //     return(
        //         <div>Welcome Guest</div>
        //     )
        // }
        //(2)Element Variable
        // let message
        // if(this.state.isLoggedIn){
        //     message=<div>Hello Pavani</div>
        // }
        // else{
        //     message=<div>Hello Guest</div>
        // }
        // return <div>{message}</div>
        //(3)ternary conditional operator
        // return(
        //     this.state.isLoggedIn ?
        //    ( <div>Welcome Pavani</div>) :
        //     (<div>Welcome Guest</div>)
        // )
        //(4) Short circuit operation
        return this.state.isLoggedIn && <div>Welcome Pavani</div>
        // Normal
        //return(
        //      <div>
        //         <h1>Welcome pavani</h1>
        //        <h1>welcome Guest</h1>
        //       </div>
        // )
    }
}
export default Greeting 