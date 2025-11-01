// En el nuevo componente SearchResultsPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {getProductos} from "../../services/ProductosService";
import ProductItem from "../../components/productItem/productItem";
// aca agregar lo de productsView
const SearchResultsPage = () => {
    // Hook para leer los parámetros de consulta (?q=busqueda)
    const [searchParams] = useSearchParams();
    const query = searchParams.get('titulo');

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (query) {
            setLoading(true);
            const filtros =`titulo=${query}`; // Prepara el filtro para el API

            getProductos(filtros)
                .then(data => {
                    setProducts(data);
                    setLoading(false);
                });
        }
    }, [query]);

    if (loading) {
        return <div>Cargando resultados para "{query}"...</div>;
    }

    return (
        <div>
            <h2>Resultados para: "{query}"</h2>
            {products.length === 0 ? (
                <p>No se encontraron productos.</p>
            ) : (
                <div className="productos-container">
                    {products.map((producto) => (
                        <ProductItem producto={producto}/>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchResultsPage;