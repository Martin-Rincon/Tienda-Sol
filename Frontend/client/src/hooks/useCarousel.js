import { useState } from "react"

export function useCarousel(visible, length) {
    const [indice, setIndice] = useState(0)
    
    const siguiente = () => {
        if (indice >= length - visible) {
            setIndice(0)
        } else {
            setIndice(indice + 1)
        }
    }
    
    const anterior = () => {
        if (indice === 0) {
            setIndice(length - visible)
        } else {
            setIndice(indice - 1)
        }
    }

    return {indice, setIndice, anterior, siguiente}
}