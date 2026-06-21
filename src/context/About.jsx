import React from 'react'
import { useContext } from 'react'
import Context from './Context'

const About = () => {
    let a=useContext(Context)
  return (
    <>
    <h3>name is {a.name} course is {a.course}and loc is {a.location}</h3>
    </>
    
  )
}

export default About