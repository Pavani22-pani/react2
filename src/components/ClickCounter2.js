import React ,{Component} from 'react'
class ClickCounter2 extends Component{
    
    render(){
        const {count,ClickHandler}=this.props
        return(
            <div>
                <button onClick={ClickHandler}>Clicked {count} times</button>
            </div>
        )
    }
}
export default ClickCounter2