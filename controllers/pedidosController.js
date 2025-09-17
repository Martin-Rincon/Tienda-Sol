import PedidosService from "../services/pedidosService.js"
import { cambioEstadoSchema, pedidoSchema, idTransform } from "./validadores.js"



class PedidosController {
    obtenerPedido(req, res) {
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const pedido = PedidosService.obtenerPedido(result_id.data);

        if (!pedido) {
            res.status(404).json({error: "No se pudo encontrar el pedido"})
            return
        }

        res.status(200).json(pedido)
    }

    crearPedido(req, res) {
        const result_body = pedidoSchema.safeParse(req.body)

        if (!result_body.success) {
            res.status(400).json(result_body.error.issues)
            return
        }

        const pedidoCreado = PedidosService.crearPedido(result_body.data);

        if (!pedidoCreado) {
            res.status(404).json({error: "No se pudo encontrar el pedido"})
            return
        }

        res.status(201).json(pedidoCreado)
    }

    actualizarPedido(req, res) {
        const result_id = idTransform.safeParse(req.params.id)
        const result_body = cambioEstadoSchema.safeParse(req.body)

        if (!result_id.success) {
            res.status(400).json(result_id.error.issues)
            return
        }
        else if (result_id.error) {
            res.status(400).json(result_body.error.issues)
            return
        }
        /*try{
        const id_pedido = result_id.data
        const nuevo_estado_json = result_body.data
        const pedido_actualizado = PedidosService.actualizarPedido(id_pedido, nuevo_estado_json)
        */
        const id_pedido = result_id.data
        const nuevo_estado_json = result_body.data
        const pedido_actualizado = PedidosService.actualizarPedido(id_pedido, nuevo_estado_json)

        if (!pedido_actualizado) {
            res.status(404).json({error: "No se pudo encontrar el pedido a actualizar"})
            return
        }

        /*    res.status(200).json(pedido_actualizado);
        } catch (err) {
            res.status(400).json({ error: err.message }); // acá devolvés 400 en vez de 500
        }
        */
        res.status(200).json(pedido_actualizado)
    }

    eliminarPedido(req, res) {
        const pedido_eliminado = PedidosService.eliminarPedido()
        if (!pedido_eliminado) {
            res.status(404).json({error: "No se pudo encontrar el pedido a eliminar"})
            return
        }
        res.status(200).json(pedido_eliminado)
    }
}

export default new PedidosController();