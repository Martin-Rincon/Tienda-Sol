import {useState} from "react";
import './Home.css'
import CategoryCarousel from "../categoryCarousel/categoryCarousel";

const Home = () => {
    const [products, setProducts] = useState([]);
    return(
        <>
            <CategoryCarousel></CategoryCarousel>
        </>
    )
}

export default Home;