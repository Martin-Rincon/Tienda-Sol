import ProductosRepository from "../repositories/productosRepository.js"
import { Categoria } from "../models/entities/categoria.js"
import UsuariosService from "./usuariosService.js"
import ProductosMapper from "../mappers/productosMapper.js";
import {InvalidRolError} from "../errors/InvalidRolError.js";
import {UserDoesNotExist} from "../errors/UserDoesNotExist.js";



class ProductoService {
    constructor() {
        this.productoRepository = new ProductosRepository()
    }

    obtenerProducto(id) {  //TODO: probarlo
        return this.productoRepository.findById(id)
            .then(producto => {
            return producto;
        })
    }

    crearProducto(nuevoProductoJson) {
        const vendedorId =nuevoProductoJson.vendedorId
        return UsuariosService.obtenerUsuario(vendedorId)
            .then(vendedor=>{
                if (!vendedor) throw new UserDoesNotExist(vendedorId)
                if(vendedor.tipo !== "VENDEDOR") throw new InvalidRolError(vendedorId)
                const categorias = nuevoProductoJson.categorias.map(c => new Categoria(c.nombre)); //
                const nuevoProducto = ProductosMapper.map(nuevoProductoJson, vendedor, categorias)
                return this.productoRepository.save(nuevoProducto)
                    .then(()=>nuevoProducto)
            })


    }
}


export default new ProductoService()