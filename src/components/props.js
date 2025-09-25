import React from 'react'
// const Temp=(props)=>{
//     console.log(props)
//     return(
//        <div>
//          <h1>
//             Hello {props.name}
//             ,Dob {props.born}        
//         </h1>
//         {props.children}
//        </div>
//     )
// } 
//Destructing props:=Method1
// const Temp=({name,born})=>{
//     return <h1>
//         Hello {name}
//         ,Dob {born}
//     </h1>
// }
//Destructing props:=Method2
const Temp= (props)=>{
    const {name,born}=props
    return (
        <h1>
            Hello {name}
            ,DOB {born}
        </h1>
    )
}
export default Temp