import React from 'react'
import { Link } from 'react-router-dom';
import style from "../HomePages/doctors.module.css"


export const Doctors = ({ id, name, education, image }) => {
    return (
        <div className={style.all_container}>

            <Link className={style.container} to={`/doctor/${id}`}>
                <img src={image} alt="" />
                <h1>{name}</h1>
                <p>{education}</p>
            </Link>

        </div>
    )
}

