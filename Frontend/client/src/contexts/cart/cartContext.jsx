import {createContext, useState, useContext, useMemo} from 'react';
import { toast } from "react-toastify";

export const CartContext = createContext();


export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                toast.info(`Agregaste otra unidad de "${product.titulo}"`);
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                toast.success(`"${product.titulo}" agregado al carrito`);
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (!existingItem) {
                toast.error(`"${product.titulo}" eliminado del carrito`); //
                return prevItems;
            }

            if (existingItem.quantity > 1) {
                toast.warning(`Quitaste una unidad de "${product.titulo}"`);
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }

            return prevItems.filter(item => item.id !== product.id);
        });
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotalItems = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems]);

    // Controla si el carrito desplegable está abierto
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Alterna el estado de apertura/cierre
    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, getCartTotalItems,toggleCart,isCartOpen, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => {
    return useContext(CartContext);
};