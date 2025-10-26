import {useState} from "react";
import './Home.css'
import CategoryCarousel from "../categoryCarousel/categoryCarousel";
import Products from "../products/Products"

const Home = () => {
    const [products, setProducts] = useState([]);
    return(
        <>
            <CategoryCarousel></CategoryCarousel>
            <Products></Products>
        </>
    )
}

export default Home;