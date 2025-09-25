import React ,{Component} from 'react'
class HoverCounter2 extends Component{
    render(){
        const {count,ClickHandler}=this.props
        return (
            <div>
               
                 <h1 onMouseOver={ClickHandler}> Hovered {count} times</h1>
            </div>
        )
    }
}
export default HoverCounter2