import React from 'react'
import Person from './Person';
 function NameList(){
    const names=['Bruce','Clerk','Diana']
    const nameList=names.map(name1=> <h1>{name1}</h1>)
    const persons=[
        {
            id:1,
            name:'pavani',
            age:21,
            skill:'React'
        },
        {
            id:2,
            name:'pani',
            age:21,
            skill:'ES6'
        },
        {
            id:3,
            name:'cherry',
            age:21,
            skill:'C'
        }
    ]
    const p1=persons.map(per=>(
    <h1>
        i am {per.name},i am {per.age} years old ,i know {per.skill}
    </h1>
    ))
    const personList=persons.map(person =>
       <Person key={person.name} person ={person}/>


    )
    return (
        <div>
            {/* <h2>{names[0]}</h2>
            <h2>{names[1]}</h2>
            <h2>{names[2]}</h2> */}
        {/*  Method-1
        {
            names.map(name => <h2>{name}</h2>)
        } */}
        {nameList}
        {p1}
        <h1>using separate component</h1>
        {personList}

        </div>
    )
 }
 export default NameList