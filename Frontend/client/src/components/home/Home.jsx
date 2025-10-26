import {useState} from "react";
import './Home.css'
import CategoryCarousel from "../categoryCarousel/categoryCarousel";
import Products from "../products/Products"
import ProductsCarousel from "../productsCarousel/productsCarousel";

const Home = () => {
    const [products, setProducts] = useState([]);
    return(
        <>
            <CategoryCarousel></CategoryCarousel>
            <Products></Products>
            <ProductsCarousel></ProductsCarousel>
        </>
    )
}

export default Home;