import React from 'react';
import { useParams } from "react-router-dom";
import { Data_Doctor } from './DataDoctor';
import styles from './doctorpage.module.css';
import { Header } from '../HomePages/Header';
import { Footer } from '../Footer/Footer';

const DoctorPage = () => {
    const { id } = useParams();
    const doctor = Data_Doctor.find(d => d.id === Number(id));

    if (!doctor) return <p>Həkim tapılmadı</p>;

    return (
        <div>
            <div className={styles.page}>
                <Header />
                <div className={styles.card}>
                    <div className={styles.info}>
                        <h1 className={styles.name}>{doctor.name}</h1>
                        <p className={styles.text}>{doctor.text}</p>
                    </div>
                    <img
                        className={styles.image}
                        src={doctor.img}
                        alt={doctor.name}
                    />
                </div>
            </div>
            <div>
                <Footer />

            </div>
        </div>

    );
};

export { DoctorPage };
