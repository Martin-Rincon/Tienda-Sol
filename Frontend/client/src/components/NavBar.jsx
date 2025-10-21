import React from 'react'
import logo from "../iconos/logo-tienda-sol.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBell, faCircleUser, faCartShopping} from '@fortawesome/free-solid-svg-icons';
import './NavBar.css'

const NavBar = () => {

    return (
    <>
        <header className='navbar-bg'>
            <nav className='navbar'>
                <div className='navbar-section-left'>
                    <img src={logo} alt="Tienda Sol Logo" className='navbar-logo'/>
                    <h1 className='navbar-title krub-bold'>TIENDA SOL</h1>
                </div>
                <div className='navbar-section-center'>
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        className= 'search-input'
                    />
                    <button type="submit" className='search-button'>
                        <FontAwesomeIcon icon={faSearch}/>
                    </button>
                </div>
                <div className='navbar-section-right'>
                    <button className='contact'>
                        Contacto
                    </button>
                    <button className='cart-bg'>
                        <FontAwesomeIcon className='cart-icon' icon={faCartShopping}/>
                        <span>0</span>
                    </button>
                    <button className='notification-bg'>
                        <FontAwesomeIcon className='notification-icon' icon={faBell} />
                    </button>
                    <button className='user-bg'>
                        <FontAwesomeIcon className='user-icon' icon={faCircleUser}/>
                    </button>
                </div>
            </nav>
        </header>
    </>
  )
}

export default NavBar