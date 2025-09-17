import ProductoService from "../services/productoService.js";
import { productoToDTO } from "../DTOs/productosDTO.js";
import {  productoSchema2, idTransform } from "./validadores.js"



class ProductosController {
    constructor() {
        this.productosService = ProductoService;
    }

    obtenerProducto(req, res) {
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const id = result_id.data
        const producto = this.productosService.obtenerProducto(id);

        if (!producto) {
            res.status(404).json({error: "Producto no encontrado"})
            return
        }

        res.status(200).json(producto)
    }

    crearProducto(req, res) {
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

        const producto_creado = this.productosService.crearProducto(result_body.data);

        if (!producto_creado) {
            res.status(500).json({error: "Error al crear el producto"})
            return
        }

        res.status(201).json(producto_creado)
    }
}


export default new ProductosController();