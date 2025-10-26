import axios from 'axios';
const API_BASE_URL = process.env.REACT_APP_API_URL


export const getProductos = () => {
    return axios.get(`${API_BASE_URL}/productos`)
        .then((res) => {
            return res.data
        })
        .catch((err) => {console.error("Error al obtener el producto:", err)});
}
//`${API_BASE_URL}/productos?sort=most_sold`
export const getProductosDestacados = () => {
    return axios.get(`http://localhost:3000/productos?sort=most_sold`)
        .then((res) => {
            return res.data
        })
        .catch((err) => {console.error("Error al obtener el producto:", err)
            return [];})
}

export const getProducto = (id) => {
    return axios.get(`http://localhost:3000/productos/${id}`)
        .then((res) => {
            return res.data
        })
        .catch((err) => {console.error("Error al obtener el producto:", err)
            return [];
        })
}