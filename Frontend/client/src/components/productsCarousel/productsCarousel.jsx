import "./productsCarousel.css"
import {productos} from "../../mockdata/Productos.js"
import ProductItem from "../productItem/productItem.jsx";
import Carousel from "../carousel/carousel.jsx";
import React, { useState, useEffect } from 'react'; // Importa useState y useEffect
// funcion para visibilidad de productos segun tam de pantalla
const getVisibleCount = () => {
    const width = window.innerWidth;

    if(width > 1553) {
        return 5;
    }
    if (width <= 1553 && width > 1253) {
        return 4;
    }
    if (width <= 1253 && width > 986) {
        return 3;
    }
    if (width <= 986 && width > 520) {
        return 2;
    }
    if (width <= 520) {
        return productos.length;
    }

};

export function ProductsCarousel() {
    // 1. Inicializa el estado con la cuenta visible actual
    const [visibleCount, setVisibleCount] = useState(getVisibleCount());

    useEffect(() => {
        // 2. Define la función de manejo de cambio de tamaño
        const handleResize = () => {
            // Actualiza el estado al nuevo valor visible
            setVisibleCount(getVisibleCount());
        };

        // 3. Agrega el listener para que la función se ejecute al cambiar el tamaño
        window.addEventListener('resize', handleResize);

        // 4. Limpia el listener cuando el componente se desmonte
        return () => window.removeEventListener('resize', handleResize);
    }, []); // El array vacío asegura que esto solo se ejecute una vez al montar

    return (
        <Carousel  size={productos.length} visible={visibleCount}>
                {productos.map((producto) => (
                    <ProductItem key={producto.id} producto={producto}/>
            ))}
        </Carousel>
    );
}

export default ProductsCarousel;