import React from 'react'
const CounterHOC = (WrappedComponent,incrementNumber) =>{
    class CounterHOC extends React.Component{
        constructor(props){
            super(props)
            this.state={
                count:0
            }
        }
        ClickHandler= () =>{
            this.setState(prevState=>{
               return{ count:prevState.count+incrementNumber} 
            })
        }
        render(){
            return <WrappedComponent count={this.state.count} ClickHandler={this.ClickHandler} {...this.props}/>
        }
    }
    return CounterHOC
}
export default CounterHOC