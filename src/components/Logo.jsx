import React from 'react'
import { allObje } from '../pictures'
import styles from "./HomePages/header.module.css"

function Logo() {
    return (
        <div className={styles.firstDiv}>
            <img className={styles.image} src={allObje.logoTerapiya} alt="" />
            <h1 className={styles.logo}>PSİXOPLUS</h1>
        </div>
    )
}

export { Logo }
