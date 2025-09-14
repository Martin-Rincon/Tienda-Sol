import { EstadoPedido } from "../enums/estadoPedido.js"

export class FactoryNotificacion {
    crearSegunEstadoPedido(estado) {
        switch(estado) {
            case EstadoPedido.PENDIENTE:
                return "Tu pedido ha sido recibido y está pendiente de confirmación."
            case EstadoPedido.CONFIRMADO:
                return "Tu pedido fue confirmado por el vendedor."
            case EstadoPedido.EN_PREPARACION:
                return "Tu pedido está siendo preparado."
            case EstadoPedido.ENVIADO:
                return "Tu pedido ha sido enviado y está en camino."
            case EstadoPedido.ENTREGADO:
                return "Tu pedido fue entregado con éxito."
            case EstadoPedido.CANCELADO:
                return "Tu pedido ha sido cancelado."
            default:
                return "El estado de tu pedido ha cambiado."
        }
    }

    crearSegunPedido(pedido) {
        //return new Notificacion(pedido.comprador, )
    }
}