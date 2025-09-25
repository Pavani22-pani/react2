import React,{Component} from 'react'

class Counter extends Component{
    constructor(props){
        super(props)
        this.state={
            count:0
        }
    }
    increment(){
        // this.setState({
        //     count:this.state.count+1
        // },()=>{
        //     console.log('call back value ',this.state.count)// -->callBack function (it is executed after incrementing the value)
        // })
        // //console.log(this.state.count)-->Synchronous execution {it is executed before incrementing the value}

        this.setState(prevState=>({
            count:prevState.count+1
        }))
        console.log(this.state.count)
    }
    incrementFive(){
        this.increment()
        this.increment()
        this.increment()
        this.increment()
        this.increment()

    }
    render(){
        return (
            <div>
                <div>Count -{this.state.count}</div>
                <button onClick={()=>this.incrementFive()}>Increment</button>
            </div>
        )
    }
}
export default Counter