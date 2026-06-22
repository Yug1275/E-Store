import React from 'react'

const ButtonComponent = (props) => {
  return (
    <div>
      <button onClick={()=>console.log(props.btnName)}>{props.btnName}</button>
    </div>
  )
}

export default ButtonComponent
