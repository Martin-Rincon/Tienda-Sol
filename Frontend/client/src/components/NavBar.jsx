import React from 'react'
import logo from "../iconos/logo-tienda-sol.png";
import carrito from "../iconos/carrito.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import './NavBar.css'
const NavBar = () => {

    return (
    <>
         <header className='navbar-bg'>
             <nav className='navbar'>
                 <div className='navbar-section-left'>
                     <div>
                            <img src={logo} alt="Tienda Sol Logo" className='navbar-logo'/>
                            <h1 className='navbar-title krub-bold'>TIENDA SOL</h1>
                     </div>
                 </div>
                 <div className='navbar-section-center'>
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            className= 'search-input'
                        />
                       <div>
                        <button type="submit" className='search-button'>
                            <FontAwesomeIcon icon={faSearch}/>
                        </button>

                      </div>
                 </div>
                 <div className='navbar-section-right'>
                     <button className='cart'>
                        <img src={carrito} alt="Carrito de Compras" className='cart-icon'/>
                         <span className="cart-count">0</span>

                     </button>


                 </div>

        </nav>
         </header>
    </>
  )
}

export default NavBar