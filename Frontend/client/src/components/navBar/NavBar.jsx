import React, {useState} from 'react'
import logo from "../../icons/logo-tienda-sol.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBell, faCircleUser, faCartShopping, faBars} from '@fortawesome/free-solid-svg-icons';
import './NavBar.css'
import {Link, useNavigate} from "react-router-dom";
import CartDropDown from '../cartDropDown/cartDropDown';
import {useCartContext} from "../../contexts/cart/cartContext" ;
import CartDrawer from "../cartDropDown/cartDrawer";


const NavBar = () => {
    const navigate = useNavigate();
    const {getCartTotalItems, toggleCart, showDrawer } = useCartContext();
    const [text, setText] = useState("")
    const searchProduct = async () => {
        if (text.trim()!=="") { // Solo busca si hay texto

            const query = encodeURIComponent(text.trim());

            navigate(`/productos?titulo=${query}`);
        } else {
            console.log("El campo de búsqueda está vacío.");
        }
    };
    return (
        <div className='navbar-bg'>
            <nav className='navbar'>
                <div className="navbar-section-left">
                    <Link to="/" style={{textDecoration: 'none'}}>
                        <div className='navbar-brand'>
                            <img src={logo} alt="Tienda Sol Logo" className='navbar-logo'/>
                            <h1 className='navbar-title krub-bold'>TIENDA SOL</h1>
                        </div>
                    </Link>
                    <button className='menu-secondary-bg'>
                        <FontAwesomeIcon className='menu-icon' icon={faBars}/>
                    </button>
                </div>


                <div className='navbar-section-center'>
                    <input
                        type="text"
                        placeholder="Buscar en Tienda Sol..."
                        className= 'search-input'
                        value={text}
                        onChange={(e) => {setText(e.target.value)}}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                searchProduct();
                            }
                        }}
                    />
                    <button type="submit" className='search-button' onClick={searchProduct}>
                        <FontAwesomeIcon icon={faSearch}/>
                    </button>
                </div>



                <div className='navbar-section-right'>
                    <Link to="/contacto" className="contact" style={{textDecoration: 'none'}}>
                        Contacto
                    </Link>
                    <button className='cart-bg' onClick={toggleCart}>
                        <FontAwesomeIcon className='cart-icon' icon={faCartShopping}/>
                        <span className='cart-count'>{getCartTotalItems}</span>
                    </button>
                    {showDrawer && <CartDrawer />}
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