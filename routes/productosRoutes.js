import  ProductosController from "../controllers/productosController.js"
import express from "express"
import {errorHandler} from "../middlewares/errorHandler.js";



const router = express.Router()
const path_productos = "/productos"


router.get(path_productos + "/:id", (req, res,next) => {
    ProductosController.obtenerProducto(req, res, next)
})

router.post(path_productos, (req, res, next) => {
    ProductosController.crearProducto(req, res, next)
})

router.use(errorHandler)

export default router