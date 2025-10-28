import './Home.css'
import CategoryCarousel from "../../components/categoryCarousel/categoryCarousel";
import ProductsCarousel from "../../components/productsCarousel/productsCarousel";

const Home = () => {

    return(
        <>
            <CategoryCarousel/>

            <ProductsCarousel/>
        </>
    )
}

export default Home;