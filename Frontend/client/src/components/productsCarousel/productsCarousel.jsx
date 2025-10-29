import "./productsCarousel.css"
import {productos} from "../../mockdata/Productos.js"
import ProductItem from "../productItem/productItem.jsx";
import Carousel from "../carousel/carousel.jsx";

export function ProductsCarousel() {
    return (
        <Carousel size={productos.length} visible={5}>
                {productos.map((producto) => (
                    <ProductItem producto={producto}/>
            ))}
        </Carousel>
    );
}

export default ProductsCarousel;