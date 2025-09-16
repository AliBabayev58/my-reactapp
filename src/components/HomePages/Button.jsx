import React from 'react'
import style from "../HomePages/button.module.css"

function Button({ children, className = "", onClick }) {
    return (
        <div>
            <button className={`${style.button} ${className}`} onClick={onClick}>
                {children}
            </button>
        </div>
    )
}

export { Button }
