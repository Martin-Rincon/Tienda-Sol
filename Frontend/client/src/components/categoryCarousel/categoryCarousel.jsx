import "./categoryCarousel.css"
import {useEffect, useState} from "react";
import {categorias} from "../../mockdata/Categorias"
import CategoryItem from "../categoryItem/categoryItem";

export function CategoryCarousel() {
    const [indice, setIndice] = useState(0)
    const visible = 1

    const siguiente = () => {
        if (indice >= categorias.length - visible) {
            setIndice(0)
        } else {
            setIndice(indice + 1)
        }
    }

    const anterior = () => {
        if (indice === 0) {
            setIndice(categorias.length - visible)
        } else {
            setIndice(indice - 1)
        }
    }

    useEffect(() => {
        const interval = setInterval(() => {
            siguiente();
        }, 3000);

        return () => clearInterval(interval);
    }, [indice]);

    return (
        <div className="carousel-container">
            <div className="categoria-item">
                <CategoryItem categoria={categorias[indice]}/>
                <button
                    onClick={anterior}
                    disabled={indice === 0}
                    className={`carousel-btn left-btn ${indice === 0 ? "disabled" : ""}`}
                >
                    ◀
                </button>
                <button
                    onClick={siguiente}
                    disabled={indice >= categorias.length - visible}
                    className={`carousel-btn right-btn ${indice >= categorias.length - visible ? "disabled" : ""}`}
                >
                    ▶
                </button>
                <button className="categoria-productos-btn">
                    Ver Productos
                </button>
            </div>
        </div>
    );
}

export default CategoryCarousel;