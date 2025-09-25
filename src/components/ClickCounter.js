import React,{Component} from 'react'
import CounterHOC from './CounterHOC'

class ClickCounter extends Component{
    render(){
        const {count,ClickHandler}=this.props
        return(
            <div>
                <button onClick={ClickHandler}> {this.props.name} Clicked {count} Times</button>
            </div>
        )
    }
}
export default CounterHOC(ClickCounter,5)