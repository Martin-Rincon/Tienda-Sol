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

    crearProducto(nuevo_producto_json) {
        const vendedor_id = nuevo_producto_json.vendedorId

        return UsuariosService.obtenerUsuario(vendedor_id)
            .then(vendedor => {
                UsuariosValidator.validarVendedor(vendedor)
                const categorias = CategoriaMapper.map(nuevo_producto_json.categorias) //
                const nuevo_producto = ProductosMapper.map(nuevo_producto_json, vendedor, categorias)
                return this.productosRepository.save(nuevo_producto)})
    }
}


export default new ProductosService();