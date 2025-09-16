import { Link } from "react-router-dom";
import style from "./footer.module.css";
import { allObje } from '../../pictures';
import { Data_Doctor } from "../DataDoctor/DataDoctor";

function Footer() {
    return (
        <footer className={style.footer}>

            <div>
                <img src={allObje.logoTerapiya} alt="Logo" />
            </div>

            <ul>
                <h2>Komandamız</h2>
                {Data_Doctor.map(doc => (
                    <li key={doc.id}>
                        <Link to={`/doctor/${doc.id}`}>{doc.name}</Link>
                    </li>
                ))}
            </ul>

            <ul>
                <h2>Online xidmətlər</h2>
                <li><Link to="/onlinexidmetlər">Online ödəmə</Link></li>
                <li><Link to="/kitabtövsiyyeləri">Kitab tövsiyyələri</Link></li>
                <li><Link to="/testler">Psixoloji testlər</Link></li>
                <li><Link to="/filmtövsiyyeleri">Film tövsiyyələri</Link></li>
            </ul>

            <ul>
                <h2>Bizimlə əlaqə</h2>
                <li><a href="tel:+994100000000">+994 10 000 00 00</a></li>
                <li><a href="tel:+01200000000">+012 000 00 00</a></li>
                <li><a href="mailto:psixoplus@gmail.com">psixoplus@gmail.com</a></li>
            </ul>

            <div className={style.iframe_map}>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.1839481170186!2d49.8442202752908!3d40.38261555771611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d6b66f4e8bb%3A0xf9974561a251d4a5!2s%2228%20May%22%20metro%20station!5e0!3m2!1sen!2saz!4v1756561480600!5m2!1sen!2saz"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </div>

        </footer>
    );
}

export { Footer };
