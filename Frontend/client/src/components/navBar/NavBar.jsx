import React from 'react'
import logo from "../../iconos/logo-tienda-sol.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBell, faCircleUser, faCartShopping, faBars} from '@fortawesome/free-solid-svg-icons';
import './NavBar.css'
import {Link} from "react-router-dom";

const NavBar = () => {
    return (
        <div className='navbar-bg'>
            <nav className='navbar'>
                <Link to="/" style={{textDecoration: 'none'}}>
                    <div className='navbar-section-left'>
                        <img src={logo} alt="Tienda Sol Logo" className='navbar-logo'/>
                        <h1 className='navbar-title krub-bold'>TIENDA SOL</h1>
                    </div>
                </Link>
                <button className='menu-secondary-bg'>
                    <FontAwesomeIcon className='menu-icon' icon={faBars}/>
                </button>
                <div className='navbar-section-center'>
                    <input
                        type="text"
                        placeholder="Buscar en Tienda Sol..."
                        className= 'search-input'
                    />
                    <button type="submit" className='search-button'>
                        <FontAwesomeIcon icon={faSearch}/>
                    </button>
                </div>
                <div className='navbar-section-right'>
                    <Link to="/contacto" className="contact" style={{textDecoration: 'none'}}>
                        Contacto
                    </Link>
                    <button className='cart-bg'>
                        <FontAwesomeIcon className='cart-icon' icon={faCartShopping}/>
                        <span className='cart-count'>0</span>
                    </button>
                    <button className='notification-bg'>
                        <FontAwesomeIcon className='notification-icon' icon={faBell} />
                        <span className='notification-count'>0</span>
                    </button>
                    <button className='user-bg'>
                        <FontAwesomeIcon className='user-icon' icon={faCircleUser}/>
                    </button>
                    <button className='menu-bg'>
                        <FontAwesomeIcon className='menu-icon' icon={faBars}/>
                    </button>
                </div>
            </nav>
        </div>
    )
}

export default NavBar