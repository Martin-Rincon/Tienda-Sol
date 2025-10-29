// src/components/CartDropdown/CartDropdown.js

import React from 'react';
import { useCartContext } from '../../contexts/cart/cartContext';
import './cartDropDown.css';

const CartDropdown = () => {
    const { cartItems, removeFromCart } = useCartContext();

    return (
        <div className='cart-dropdown-container'>
            {cartItems.length === 0 ? (
                <span className='empty-message'>Tu carrito está vacío </span>
            ) : (
                // Mostrar la lista de productos
                <div className='cart-items'>
                    {cartItems.map(item => (
                        <div key={item.id} className='cart-item-card'>
                            {/*TODO: hacerlo despues*/}
                            {/* <img src={item.fotoUrl} alt={item.titulo} /> */}
                            <div className='item-details'>
                                <span className='name'>{item.titulo}</span>
                                <span className='price'>
                                    {item.quantity} x ${item.precio?.toLocaleString()}
                                </span>

                                <div className='eliminar-container'>
                                    <button
                                        className='eliminar'
                                        onClick={() => removeFromCart(item)}
                                    >
                                        Eliminar uno
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <button className='checkout-button'>
                IR A PAGAR
            </button>
        </div>
    );
};

export default CartDropdown;