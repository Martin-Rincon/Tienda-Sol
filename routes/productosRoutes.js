import  ProductosController from "../controllers/productosController.js"
import express from "express"



const router = express.Router()
const path_productos = "/productos"


router.get(path_productos + "/:id", (req, res) => {
    ProductosController.obtenerProducto(req, res)
})

router.post(path_productos, (req, res) => {
    ProductosController.crearProducto(req, res)
})


export default router