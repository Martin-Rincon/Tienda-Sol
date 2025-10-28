import "./categoryCarousel.css"
import {categorias} from "../../mockdata/Categorias"
import CategoryItem from "../categoryItem/categoryItem"
import Carousel from "../carousel/carousel.jsx"

export function CategoryCarousel() {    
    return (
        <Carousel size={categorias.length} timePerSlide={5000}>
            {categorias.map(categoria => (
                    <CategoryItem categoria={categoria}/>
            ))}
        </Carousel>
    );
}

export default CategoryCarousel;