import React, { useState } from 'react'
import { Link } from "react-router-dom";
import styles from "./header.module.css"
import { Data_Doctor } from '../DataDoctor/DataDoctor';
import { Logo } from '../Logo'

function Header() {
  const [open, setOpen] = useState(false) 

  const onClick = () => {
    setOpen(prev => !prev);
  }

  return (
    <header>
      <i onClick={onClick} className={`fa-solid fa-bars ${styles.menu}`}></i>
      <Logo />

      <ul className={`${styles.headerUl} ${open ? styles.headerUlActive : ''}`}>
        
        <li className={styles.li_1}><Link to="/haqqimizda">Haqqımızda</Link></li>
        <li className={styles.li_2}>
          <Link>Komandamız</Link>
          <ul className={styles.team_add}>
            {Data_Doctor.map(doc => (
              <li key={doc.id}>
                <Link to={`/doctor/${doc.id}`}>{doc.name}</Link>
              </li>
            ))}
          </ul>
        </li>
        <li className={styles.li_3}>
          <Link className={styles.linkLike}>Online xidmətlər</Link>
          <ul className={styles.add_ul}>
            <li><Link to="/onlinexidmetlər">Online ödəmə</Link></li>
            <li><Link to="/kitabtövsiyyeləri">Kitab tövsiyyələri</Link></li>
            <li><Link to="/testler">Psixoloji testlər</Link></li>
            <li><Link to="/filmtövsiyyeleri">Film tövsiyyələri</Link></li>
          </ul>
        </li>
        <li className={styles.li_4}>
          <a href='https://forms.cloud.microsoft/r/763qBW677P?origin=lprLink'>Xidmət Qiymətləndirmə</a>
        </li>
        <li className={styles.li_5}><Link to="/contact">Əlaqə</Link></li>
      </ul>

      <div className={styles.buttonWrapper}>
        <Link  to="/contact"  className={`${styles.cButton} ${styles.cButtonGooey}`}>
          ONLİNE SEANS
          <div className={styles.cButtonBlobs}>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </Link>
      </div>
    </header>
  )
}

export { Header }
