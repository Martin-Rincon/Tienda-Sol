import ProductoService from "../services/productoService.js";
import { showBodyErrors, validarIdParam } from "./validadores.js"
import { productoSchema } from "./schemas/productoSchema.js";
import { ProductoDoesNotExist } from "../errors/ProductoDoesNotExist.js";
import ProductosDTOs from "../DTOs/productosDTO.js";



class ProductosController {
    constructor() {
        this.productosService = ProductoService;
    }

    obtenerProducto(req, res, next) {
        const producto_id = validarIdParam(req, res)

        this.productosService.obtenerProducto(producto_id)
            .then(productoBuscado => {
                if (!productoBuscado) {
                    throw new ProductoDoesNotExist(producto_id)
                }

                res.status(200).json(ProductosDTOs.productoToDTO(productoBuscado))
            })
            .catch(next)
    }

    crearProducto(req, res, next) {
        const body = req.body
        const result_body = productoSchema.safeParse(body)

        if (!result_body.success) {
            return showBodyErrors(req, res, result_body)
        }

        this.productosService.crearProducto(result_body.data)
            .then(producto_creado => res.status(201).json(ProductosDTOs.productoToDTO(producto_creado)))
            .catch(next)
    }
}

export default new ProductosController();