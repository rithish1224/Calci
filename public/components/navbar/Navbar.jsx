
import './Navbar.css'
import {Link,useLocation} from 'react-router-dom'

const Navbar = () => {
  const location = useLocation();


  return (
    <div className='navbar'>
        <Link to='/'><h2>Calci.</h2></Link>
        <div className="navbar-menu">
          <Link to="/Calc" className={location.pathname === '/Calc' ? 'active-link' : ''}>Arithmetic Calculator</Link>
          <Link to="/Bmi" className={location.pathname === '/Bmi' ? 'active-link' : ''}>BMI Calculator</Link>
        </div>
    </div>
  )
}

export default Navbar