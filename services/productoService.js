import ProductosRepository from "../repositories/productosRepository.js"
import { Categoria } from "../models/entities/categoria.js"
import UsuariosService from "./usuariosService.js"
import ProductosMapper from "../mappers/productosMapper.js";



class ProductoService {
    constructor() {
        this.productoRepository = new ProductosRepository()
    }

    obtenerProducto(id) {
        return this.productoRepository.findById(id)
    }

    crearProducto(nuevoProductoJson) {
        const vendedor = UsuariosService.obtenerUsuario(nuevoProductoJson.vendedorId)

        if (!vendedor || vendedor.tipo !== "VENDEDOR") {  //capaz la verificacion de tipo va en el controlador
            throw new Error("Vendedor no existe o no es un vendedor")
        }

        const categorias = nuevoProductoJson.categorias.map(c => new Categoria(c.nombre)); //
        const nuevoProducto = ProductosMapper.map(nuevoProductoJson, vendedor, categorias)

        return this.productoRepository.save(nuevoProducto)
    }
}


export default new ProductoService()