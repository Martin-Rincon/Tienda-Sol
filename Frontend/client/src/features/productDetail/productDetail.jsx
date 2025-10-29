import { useParams } from "react-router-dom";
import './productDetail.css'

import {useEffect, useState} from "react";
import {getProductoById, getProductosVendedor} from "../../services/ProductosService";
import {useCartContext} from "../../contexts/cart/cartContext";
import ProductsCarousel from "../../components/productsCarousel/productsCarousel";

const ProductDetail = () => {
    const { id } = useParams();
    /*const producto = productos.find(h => h.id === parseInt(id));*/
    const [producto, setProducto] = useState(null);
    const [productosVendedor, setProductos] = useState([]);
    const {addToCart} = useCartContext()
    /*
    useEffect(() => {
        getProductoById(id)
            .then(producto_buscado => setProducto(producto_buscado))
            .catch(err => console.error(err))
    }, [id]);
    */
    useEffect(() => {
        getProductoById(id)
            .then(producto_buscado => {
                console.log(producto_buscado.vendedor);
                setProducto(producto_buscado)
                return getProductosVendedor(producto_buscado.vendedor)
            })
            .then(productos_vendedor => {
                console.log(productos_vendedor)
                setProductos(productos_vendedor)
            })
            .catch(err => console.error(err));
    }, [id]);

    if (!producto) {
        return (
            <div className="producto-item">
                <div className="producto-header">
                    <h1>Producto no encontrado</h1>
                    <p>No pudimos encontrar el producto deseado</p>
                </div>
            </div>
        );
    }

    const clicComprarProducto = () => {
        addToCart({
            id: producto.id,
            titulo: producto.titulo,
            precio: producto.precio,
        })
    }

    return (
        <div className="producto-detail-wrapper">
            <div className="producto-detail-container">
                <div className="producto-image-section">
                    <img
                        src={producto.fotos[0]}
                        alt={producto.titulo}
                        className="producto-imagen"
                    />
                </div>
                <div className="producto-content">
                    <div className="producto-header">
                        <h1 className="producto-nombre">{producto.titulo}</h1>
                    </div>
                    <div className="producto-info-section">
                        <div className="producto-description">
                            {producto.descripcion}
                        </div>

                        <div className="producto-price-section">
                            <div className="producto-precio">$ {producto.precio?.toLocaleString()}</div>
                            <div className="price-details">Impuestos incluidos</div>
                        </div>
                    </div>
                    <div className="comprar-container">
                        <button className="comprar" onClick={clicComprarProducto}>Comprar</button>
                    </div>
                </div>
            </div>
            <ProductsCarousel productos={productosVendedor}/>
        </div>
    );
};


export default ProductDetail;