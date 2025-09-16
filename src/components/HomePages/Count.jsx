import React from 'react'
import { useState, useEffect } from 'react'


function Count({target, step, inter = 30}) {
    const [count, setCount] = useState(0)


    useEffect(() => {
        let current = 0
        const interval = setInterval(() => {
            current += step
            if (current >= target) {
                current = target
                clearInterval(interval)
            }
            setCount(current)

        }, inter)
        return () => clearInterval(interval)
    }, [target, step, inter])
    return <p>{count}</p>
   
}

export { Count }
