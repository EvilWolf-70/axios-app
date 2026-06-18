import React from 'react'

const Button = ({children, text, classlist, onClick, type = "button", isDisabled}) => {
  return (
   <button type={type} className={classlist} onClick={onClick} disabled={isDisabled}>
    {children}
   </button>
  )
}

export default Button