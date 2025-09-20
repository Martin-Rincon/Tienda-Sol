import ProductoService from "../services/productoService.js";
import { productoToDTO } from "../DTOs/productosDTO.js";
import {  productoSchema2, idTransform } from "./validadores.js"
import {ProductoDoesNotExist} from "../errors/ProductoDoesNotExist.js";



class ProductosController {
    constructor() {
        this.productosService = ProductoService;
    }

    obtenerProducto(req, res, next) {
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const id = result_id.data
        this.productosService.obtenerProducto(id)
            .then(productoBuscado =>{
                if (!productoBuscado) {
                    throw new ProductoDoesNotExist(id)
                }
                res.status(200).json(productoBuscado)
            })
            .catch(next)




    }

    crearProducto(req, res, next) {
        const body = req.body
        const result_body = productoSchema2.safeParse(body)

        if (!result_body.success) {
            const errores = result_body.error.issues.map(e => ({
                path: e.path.join("."),
                message: e.message
            }));
            res.status(400).json({errores})
            return
        }
        this.productosService.crearProducto(result_body.data)
            .then(producto_creado => {res.status(201).json(producto_creado)})
            .catch(next)



    }
}


export default new ProductosController();