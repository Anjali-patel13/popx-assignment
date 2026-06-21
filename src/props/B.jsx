import React, { Component } from 'react'

export default class B extends Component {
  render() {
    return (
      <>
      
      <h1>class based props <br></br>
        {this.props.course}
      </h1>
      
      </>
    )
  }
}
