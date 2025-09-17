import DireccionesService from "../services/direccionesService.js"
import { idTransform, direccionEntregaSchema } from "./validadores.js";

class DireccionesController {
    obtenerDireccion(req, res) {
        const resultId = idTransform.safeParse(req.params.id)

        if (resultId.error) {
            res.status(400).json(resultId.error.issues)
            return
        }

        const direccion = DireccionesService.obtenerDireccion(resultId.data);

        if (!direccion) {
            res.status(404).json({error: "No se pudo encontrar la direccion"})
            return
        }

        res.status(200).json(direccion)
    }

    crearDireccion(req, res) {
        const resultBody = direccionEntregaSchema.safeParse(req.body)

        if (!resultBody.success) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        const direccionCreada = DireccionesService.crearDireccion(resultBody.data);

        if (!direccionCreada) {
            res.status(404).json({error: "Error al crear la direccion"})
            return
        }

        res.status(201).json(direccionCreada)
    }

    actualizarDireccion(req, res) {
        const resultId = idTransform.safeParse(req.params.id)
        const resultBody = direccionEntregaSchema.safeParse(req.body)

        if (!resultBody.success || resultId.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        const idDireccion = resultId.data
        const nuevaDireccion = resultBody.data

        const direccion_actualizada = DireccionesService.actualizarDireccion(nuevaDireccion, idDireccion)

        if (!direccion_actualizada) {
            res.status(404).json({error: "No se pudo encontrar la direccion a actualizar"})
            return
        }

        res.status(200).json(direccion_actualizada)
    }

    eliminarDireccion(req,res) {
        const resultId = idTransform.safeParse(req.params.id)

        if(resultId.error) {
            res.status(400).json(resultId.error.issues)
            return
        }

        const direccion_eliminada = DireccionesService.eliminarDireccion(resultId.data)

        if (!direccion_eliminada) {
            res.status(404).json({error: "No se pudo encontrar el pedido a eliminar"})
            return
        }

        res.status(200).json(direccion_eliminada)
    }
}

export default new DireccionesController()