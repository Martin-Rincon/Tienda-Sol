import axios from 'axios';
const API_BASE_URL = process.env.REACT_APP_API_URL


//`${API_BASE_URL}/productos?sort=most_sold`
export const getProductosDestacados = () => {
    return axios.get(API_BASE_URL+`/productos?sort=most_sold`)
        .then((res) =>res.data)
        .catch((err) => {
            console.error("Error al obtener el producto:", err)
            return [];
        })
}

export const getProductoById = (id) => {
    return axios.get(API_BASE_URL+`/productos/${id}`)
        .then((res) => res.data)
        .catch((err) => {
            console.error("Error al obtener el producto:", err)
            return [];
        })
}
export const getProductos = (filtros) => {
    return axios.get(API_BASE_URL+`/productos?${filtros}`)
        .then((res) => res.data)
        .catch((err) => {
            console.error("Error al obtener los productos de búsqueda:", err);
            return [];
        });
}

export const getProductosVendedor = (idVendedor, filtros) => {
    return axios.get(API_BASE_URL+`/usuarios/${idVendedor}/productos?${filtros}`)
        .then((res) => res.data)
        .catch((err) => {
            console.error("Error al obtener los productos del vendedor:", err);
            return [];
        });
}