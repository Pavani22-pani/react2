import React,{Component} from 'react'
import Input from './Input'
class FocusInput extends Component{
    constructor(props){
        super(props)
        this.componentRef=React.createRef()

    }
    clickHandler = () =>{
      
        this.componentRef.current.focusInput()
    }
    render(){
        return(
            <div>
                <h1>gm</h1>
                <Input ref={this.componentRef}/>
                <button onClick={this.ClickHandler}>Focus Input</button>
            </div>
        )
    }
}
export default FocusInput