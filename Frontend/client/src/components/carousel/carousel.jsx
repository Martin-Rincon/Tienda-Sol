import "./carousel.css"
import { useEffect } from "react";
import { useCarousel } from "../../hooks/useCarousel";

const Carousel = ({children, size, visible=1, timePerSlide=0}) => {
    const {indice, setIndice, anterior, siguiente} = useCarousel(visible, size);

    useEffect(() => {
        if(timePerSlide > 0) {
            const interval = setInterval(() => {
            // Utilizamos la función de actualización para obtener el estado anterior (prevIndice)
            setIndice(prevIndice => {
                if (prevIndice >= size - visible) {
                    return 0; // Vuelve al inicio
                } else {
                    return prevIndice + 1; // Avanza
                }
            });
            }, timePerSlide);

            return () => clearInterval(interval);
        }
    }, [timePerSlide, size, visible, setIndice]);

    return(
        <div className="carousel-container">
            <div className="carousel-elements">
                <button
                    onClick={anterior}
                    disabled={indice === 0}
                    className={`carousel-btn left-btn ${indice === 0 ? "disabled" : ""}`}
                >
                    ◀
                </button>

                {children.slice(indice, indice + visible)}

                <button
                    onClick={siguiente}
                    disabled={indice >= size - visible}
                    className={`carousel-btn right-btn ${indice >= size - visible ? "disabled" : ""}`}
                >
                    ▶
                </button>
            </div>
        </div>
    )
}

export default Carousel