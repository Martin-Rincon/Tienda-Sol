import "./Products.css"
import ProductItem from "../productItem/productItem.jsx"

const Products = () => {
    return(
        <div className="products-section">
            <ProductItem id="1"></ProductItem>
            <ProductItem id="2"></ProductItem>
            <ProductItem id="3"></ProductItem>
            <ProductItem id="4"></ProductItem>
            <ProductItem id="5"></ProductItem>
            <ProductItem id="6"></ProductItem>
            <ProductItem id="7"></ProductItem>
            <ProductItem id="8"></ProductItem>
            <ProductItem id="9"></ProductItem>
            <ProductItem id="10"></ProductItem>
        </div>
    );
}

export default Products;