import PedidosRepository from "../repositories/pedidosRepository.js"
import { ItemPedido } from "../models/entities/itemPedido.js"
import ProductosService from "./productoService.js";
import UsuariosService from "./usuariosService.js"
import PedidosMapper from "../mappers/pedidosMapper.js";
import NotificacionesService from "./notificacionesService.js";
import {CompradorDoesNotExist} from "../errors/CompradorDoesNotExist.js";
import {ProductoDoesNotExist} from "../errors/ProductoDoesNotExist.js";
import DireccionesMapper from "../mappers/direccionesMapper.js";
import {InvalidPedidoEstadoError} from "../errors/InvalidPedidoEstadoError.js";
import {UserDoesNotExist} from "../errors/UserDoesNotExist.js";
import {PedidoDoesNotExist} from "../errors/PedidoDoesNotExist.js";



class PedidosService {
    constructor() {
        this.pedidosRepository = new PedidosRepository()
    }

    obtenerPedido(id) {  //TODO: hay que probarlo no me acuerdo si lo probe
        return this.pedidosRepository.findById(id)
            .then((pedido)=>pedido)

    }

    crearPedido(nuevoPedidoJson) {
        const compradoId= nuevoPedidoJson.compradorId
        return  UsuariosService.obtenerUsuario(compradoId)
            .then(comprador=>{
                if (!comprador) {
                    throw new CompradorDoesNotExist(compradoId)
                }
                return Promise.all(
                    nuevoPedidoJson.items.map(itemJson => {
                        return ProductosService.obtenerProducto(itemJson.productoId)
                        .then(productoBuscado=>{
                            if (!productoBuscado) {
                                throw new ProductoDoesNotExist(itemJson.productoId);
                            }

                            return new ItemPedido(productoBuscado, itemJson.cantidad, productoBuscado.getPrecio());
                        })
                    })
                )
                .then(items=>{
                    const direccion = DireccionesMapper.map(nuevoPedidoJson.direccionEntrega)
                    const nuevoPedido = PedidosMapper.map(nuevoPedidoJson, comprador, items, direccion)
                    NotificacionesService.crearNotificacion(nuevoPedido)
                    return this.pedidosRepository.save(nuevoPedido)
                        .then(()=>nuevoPedido)
                })}
            );

    }
        //NotificacionesService.crearNotificacion(nuevoPedido)
    obtenerPedidosPorUserId(userId) { //TODO:
        return this.pedidosRepository.findByUserId(userId)
            .then(pedidos=> pedidos)
    }

    actualizarPedido(idPedido, nuevoEstadoJson) { //TODO:
        const usuarioId =nuevoEstadoJson.usuarioId
        const usuario = UsuariosService.obtenerUsuario(usuarioId)
        if(!usuario){
            throw new UserDoesNotExist(usuarioId)
        }
        const pedido = this.pedidosRepository.findById(idPedido)
        if(!pedido){
            throw new PedidoDoesNotExist(idPedido)
        }
        if (pedido.estado === "ENVIADO" && nuevoEstadoJson.estado === "CANCELADO") {
            throw new InvalidPedidoEstadoError()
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