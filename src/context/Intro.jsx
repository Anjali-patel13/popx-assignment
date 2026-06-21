import React from 'react'
import { useContext } from 'react'
import Context from './Context'

const Intro = () => {
    let b=useContext(Context)
  return (
    <>
    welcome to {b.name} and loc is {b.location}
    </>
  )
}

export default Intro