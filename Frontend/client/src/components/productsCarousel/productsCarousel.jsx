import "./productsCarousel.css"
import {useState} from "react";
import {productos} from "../../mockdata/Productos.js"
import ProductItem from "../productItem/productItem.jsx";

export function ProductsCarousel() {
    const [indice, setIndice] = useState(0)
    const visible = 4

    const siguiente = () => {
        if (indice >= productos.length - visible) {
            setIndice(0)
        } else {
            setIndice(indice + 1)
        }
    }

    const anterior = () => {
        if (indice === 0) {
            setIndice(productos.length - visible)
        } else {
            setIndice(indice - 1)
        }
    }

    return (
        <div className="carousel-container">
            <div className="producto-item">
                <div className="productos-container">
                    {productos.slice(indice, indice + visible).map((producto) => (
                        <div className="producto-wrapper" key={producto.id}>
                            <ProductItem producto={producto} />
                        </div>
                    ))}
                </div>
                <button
                    onClick={anterior}
                    disabled={indice === 0}
                    className={`carousel-btn left-btn ${indice === 0 ? "disabled" : ""}`}
                >
                    ◀
                </button>
                <button
                    onClick={siguiente}
                    disabled={indice >= productos.length - visible}
                    className={`carousel-btn right-btn ${indice >= productos.length - visible ? "disabled" : ""}`}
                >
                    ▶
                </button>
            </div>
        </div>
    );
}

export default ProductsCarousel;