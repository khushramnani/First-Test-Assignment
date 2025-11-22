import React from 'react'

const Button = ({onClick}) => {
  return (
<>
        <button className="done-btn" onClick={onClick}>
          Done
        </button>
</>
  )
}

export default Button
