import { createContext, useState, useContext } from 'react';
export const CartContext = createContext();


export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };

    const getCartTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };
    // Controla si el carrito desplegable está abierto
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Alterna el estado de apertura/cierre
    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, getCartTotalItems,toggleCart,isCartOpen }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => {
    return useContext(CartContext);
};