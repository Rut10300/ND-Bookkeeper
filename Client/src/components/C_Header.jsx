import { NavLink, Link } from "react-router-dom"
import styles from '../css/header.module.css';
import jk from '../A.jpg'
export default function Header({ isCustomerLogin = false }) {
    return (
        <>
            <header>
                <div className={styles.header}>
                    <ul >
                        <li>{isCustomerLogin && <Link to={`files`}>טפסים</Link>}</li>
                        <li>{isCustomerLogin && <Link to={`profile`}>פרופיל</Link>}</li>
                        <li><Link to={`articles`}>מאמרים</Link></li>
                        <li><Link to={`links`}>קישורים שימושים</Link></li>
                        <li><Link to={`.`} ><img className={styles.img} src={jk} alt="לוגו"/> </Link> </li>
                        <li><Link to={`contactUs`}> צור קשר</Link></li>
                        <li><Link to={`domains`}>תחומים</Link></li>
                        <li>{!isCustomerLogin && <NavLink to={'login'}>כניסת לקוחות</NavLink>}</li>
                        <li>{isCustomerLogin && <NavLink to={`/home`} >התנתקות</NavLink>}</li>
                    </ul>
                </div>
            </header>
        </>
    )
}
