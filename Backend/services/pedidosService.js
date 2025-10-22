import PedidosRepository from "../repositories/pedidosRepository.js"
import { ItemPedido } from "../models/entities/itemPedido.js"
import ProductosService from "./productosService.js";
import UsuariosService from "./usuariosService.js"
import PedidosMapper from "../mappers/pedidosMapper.js";
import NotificacionesService from "./notificacionesService.js";
import DireccionesMapper from "../mappers/direccionesMapper.js";
import PedidosValidator from "./validators/pedidosValidator.js"
import UsuariosValidator from "./validators/usuariosValidator.js";
import ProductosValidator from "./validators/productosValidator.js"
import productosService from "./productosService.js";



export class PedidosService {
    constructor() {
        this.pedidosRepository = new PedidosRepository()
    }

    obtenerPedido(usuario_id) {
        return this.pedidosRepository.findById(usuario_id)
            .then(pedido => PedidosValidator.validarPedido(pedido))
    }
    
    obtenerPedidos(filtros) {
        return this.pedidosRepository.findBy(filtros)
            .then(pedidos => PedidosValidator.validarPedidos(pedidos))
    }

    crearPedido(nuevoPedidoJson) {
        const comprador_id = nuevoPedidoJson.compradorId

        return UsuariosService.obtenerUsuario(comprador_id)
            .then(comprador => {
                UsuariosValidator.validarComprador(comprador)
                // TODO: Copiar y pegar en el mapper?
                return Promise.all(nuevoPedidoJson.items.map(itemJson => {
                        return ProductosService.obtenerProducto(itemJson.productoId)
                        .then(productoBuscado => {
                            ProductosValidator.validarProducto(productoBuscado)
                            ProductosValidator.validarStock(productoBuscado, itemJson.cantidad)

                            return new ItemPedido(productoBuscado, itemJson.cantidad);
                        })
                }))
                    // ItemsPedidoMapper.mapAll(nuevoPedidoJson.items)
                .then(items => {
                    const direccion = DireccionesMapper.map(nuevoPedidoJson.direccionEntrega)
                    const nuevo_pedido = PedidosMapper.map(nuevoPedidoJson, comprador, items, direccion)

                    return ProductosService.reducirStock(items)
                        .then(() => {
                            NotificacionesService.crearNotificacion(nuevo_pedido)
                            return this.pedidosRepository.save(nuevo_pedido)
                        })
                })
            })
    }

    actualizarPedido(pedidoId, nuevoEstadoJson) {
        console.log("🟦 Entrando a actualizarPedido con:", pedidoId, nuevoEstadoJson)
        const usuario_id = nuevoEstadoJson.usuarioId
        console.log("🟩 Buscando usuario:", usuario_id)
        return UsuariosService.obtenerUsuario(usuario_id)
            .then(usuario => {
                console.log("🟨 Usuario obtenido:", usuario)
                UsuariosValidator.validarUsuario(usuario)
                console.log("🟧 Usuario validado, buscando pedido:", pedidoId)
                return this.pedidosRepository.findById(pedidoId)
                    .then(pedido => {
                        console.log("1️⃣ Pedido encontrado:", pedido.estado)
                        PedidosValidator.validarPedido(pedido)
                        PedidosValidator.validarCambioEstado(pedido, nuevoEstadoJson.estado)
                        console.log("2️⃣ Estado nuevo:", nuevoEstadoJson.estado)
                        if (pedido.estado === nuevoEstadoJson.estado) {
                            console.log("⚠️ Mismo estado, no actualiza")
                            return pedido
                        }
                        if (nuevoEstadoJson.estado === "ENVIADO") {
                            console.log("📦 Agregando ventas (ENVIADO)")
                            return ProductosService.agregarVentas(pedido.items)
                                .then(() => this.pedidosRepository.updateState(pedidoId, usuario, nuevoEstadoJson.estado, nuevoEstadoJson.motivo))
                        }
                        console.log("➡️ Llamando a updateState con:", nuevoEstadoJson.estado)
                        return this.pedidosRepository.updateState(pedidoId, usuario, nuevoEstadoJson.estado, nuevoEstadoJson.motivo)
                    })
            })
            .then(pedidoActualizado => {
                console.log("Pedido actualizado:", pedidoActualizado)
                NotificacionesService.crearNotificacion(pedidoActualizado)
                return pedidoActualizado
            })
    }
}

export default new PedidosService()