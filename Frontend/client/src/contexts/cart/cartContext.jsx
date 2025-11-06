import {createContext, useState, useContext, useMemo, useEffect} from 'react';
import { toast } from "react-toastify";

export const CartContext = createContext();


export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // PARA MOSTRAR UN SNACKBAR //
    const [lastAdded, setLastAdded] = useState(null)
    const [showLastAdded, setShowLastAdded] = useState(false)

    // PARA MOSTRAR EL DRAWER (SIDEBAR) //
    const [showDrawer, setShowDrawer] = useState(false)


    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existing_item = prevItems.find(item => item.id === product.id)
            let updated_items

            if (existing_item) {
                updated_items = prevItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            } else {
                updated_items = [...prevItems, { ...product, quantity: 1 }]
            }

            return updated_items
        });

        setLastAdded({ ...product, _cartEventId: Date.now() })
        setShowLastAdded(true)
    }

    const handleCloseSnackbar = () => setShowLastAdded(false);

    const removeFromCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem.quantity === 1) {
                toast.error(`"${product.titulo}" eliminado del carrito`); //
                return prevItems.filter(item => item.id !== product.id)
            } else {
                toast.warning(`Quitaste una unidad de "${product.titulo}"`);
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }
        });
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const toggleCart = () => {
        setShowDrawer(!showDrawer);
    };

    const getCartTotalItems = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems]);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, getCartTotalItems, removeFromCart, clearCart, lastAdded, showLastAdded, handleCloseSnackbar, toggleCart, showDrawer }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => {
    return useContext(CartContext);
};