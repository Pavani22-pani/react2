import React,{Component} from 'react'
import LifeCycleB from './LifeCycleB'
class LifeCycleA extends Component{
    constructor(props){
        super(props)
        this.state={
            name:'Pavani'
        }
        console.log('LifeCycleA constructor')
    }
    static getDerivedStateFromProps(props,state){
        console.log('LifeCycleA GetDerivedStateFromProps')
        return null
    }
    componentDidMount(){
        console.log('LifeCycleA componentDidMount')
    }
    shouldComponentUpdate(){
        console.log('LifeCycle A shouldComponentUpdate')
        return true
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log('LifeCycle A getSnapshotBeforeUpdate')
        return null
    }
    componentDidUpdate(prevProps,prevState,snapShot){
        console.log('LifeCycle A componentDidUpdate')
    }
    changeState=()=>{
        this.setState({
            name:'CodeEvolution'
        })
    }
    render(){
        console.log('LifeCycleA render')
        return(
            <div>
                <div>LifeCycleA</div>
                <LifeCycleB/>
                <button onClick={this.changeState}> Change State</button>

            </div>
        )
    }

}
export default LifeCycleA