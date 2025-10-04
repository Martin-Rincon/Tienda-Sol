import  ProductosController from "../controllers/productosController.js"
import express from "express"
import {errorHandler} from "../middlewares/errorHandler.js";
import {productsParametersHandler} from "../middlewares/productsParametersHandler.js";



const router= express.Router()


router.route("/:id")
    .get(ProductosController.obtenerProducto)

router.route("/")
    .get(productsParametersHandler, ProductosController.obtenerProductosPaginado)
    .post(ProductosController.crearProducto)



router.use(errorHandler)

export default router;