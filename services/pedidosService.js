import PedidosRepository from "../repositories/pedidosRepository.js"
import { Pedido } from "../models/entities/pedido.js"
import { ItemPedido } from "../models/entities/itemPedido.js"
import { Usuario } from "../models/entities/usuario.js"
import { DireccionEntrega } from "../models/entities/direccionEntrega.js";
import ProductosService from "./productoService.js";
import UsuariosService from "./usuariosService.js"
import PedidosMapper from "../mappers/pedidosMapper.js";
import NotificacionesService from "./notificacionesService.js";



class PedidosService {
    constructor() {
        this.pedidosRepository = new PedidosRepository()
    }

    obtenerPedido(id) {
        return this.pedidosRepository.findById(id)
    }

    crearPedido(nuevoPedidoJson) {
        const comprador = UsuariosService.obtenerUsuario(nuevoPedidoJson.compradorId)

        if (!comprador) {
            throw new Error("El comprador no existe")
        }

        const items = nuevoPedidoJson.items.map(itemJson => {
            const productoBuscado = ProductosService.obtenerProducto(itemJson.productoId);
            if (!productoBuscado) {
                throw new Error(`Producto con id ${itemJson.productoId} no existe`);
            }

            return new ItemPedido(productoBuscado, itemJson.cantidad, productoBuscado.getPrecio());
        });

        const nuevoPedido = PedidosMapper.map(nuevoPedidoJson, comprador, items)
        NotificacionesService.crearNotificacion(nuevoPedido)
        return this.pedidosRepository.save(nuevoPedido)
    }

    obtenerPedidosPorUserId(userId) {
        return this.pedidosRepository.findByUserId(userId)
    }

    actualizarPedido(idPedido, nuevoEstadoJson) {
        const usuario = UsuariosService.obtenerUsuario(nuevoEstadoJson.usuarioId)
        const pedido = this.pedidosRepository.findById(idPedido)

        if (pedido.estado === "ENVIADO" && nuevoEstadoJson.estado === "CANCELADO") {
            throw new Error(`Ups. No se puede modificar el pedido...`)
        }

        const pedido_actualizado = this.pedidosRepository.update(idPedido, usuario, nuevoEstadoJson.estado, nuevoEstadoJson.motivo)

        if (pedido_actualizado){
            NotificacionesService.crearNotificacion(pedido_actualizado)
        }

        return pedido_actualizado
    }

    eliminarPedido(id) {
        return this.pedidosRepository.deleteById(id)
    }
}



export default new PedidosService()