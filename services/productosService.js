import ProductosRepository from "../repositories/productosRepository.js"
import UsuariosService from "./usuariosService.js"
import ProductosMapper from "../mappers/productosMapper.js";
import CategoriaMapper from "../mappers/categoriasMapper.js";
import ProductosValidator from "./validators/productosValidator.js"
import UsuariosValidator from "./validators/usuariosValidator.js";



class ProductosService {
    constructor() {
        this.productosRepository = new ProductosRepository()
    }

    obtenerProducto(producto_id) {
        return this.productosRepository.findById(producto_id)
            .then(producto => ProductosValidator.validarProducto(producto))
    }

    obtenerProductosPaginado(pagina, filtros, ordenamiento) {
        return this.productosRepository.findbyPage(pagina, filtros, ordenamiento)
            .then(productos => ProductosValidator.validarProductos(productos))
    }

    crearProducto(nuevoProductoJson) {
        const vendedor_id = nuevoProductoJson.vendedorId

        return UsuariosService.obtenerUsuario(vendedor_id)
            .then(vendedor => {
                UsuariosValidator.validarVendedor(vendedor)
                const categorias = CategoriaMapper.map(nuevoProductoJson.categorias)
                const nuevo_producto = ProductosMapper.map(nuevoProductoJson, vendedor, categorias)
                return this.productosRepository.save(nuevo_producto)})
    }

    reducirStock(items) {
        return Promise.all(
            items.map(item => this.productosRepository.decreaseStock(item))
        )
    }

    agregarVentas(items) {
        return Promise.all(
            items.map(item => this.productosRepository.updateQuantitySold(item))
        )
    }
}


export default new ProductosService();