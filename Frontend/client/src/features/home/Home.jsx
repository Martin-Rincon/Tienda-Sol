import './Home.css'
import CategoryCarousel from "../../components/categoryCarousel/categoryCarousel";
import ProductsCarousel from "../../components/productsCarousel/productsCarousel";
import {productos} from "../../mockdata/Productos";

const Home = () => {

    return(
        <>
            <CategoryCarousel/>
            <ProductsCarousel productos={productos} />
        </>
    )
}

export default Home;