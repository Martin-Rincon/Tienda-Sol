import { EstadoPedido } from "../enums/estadoPedido.js"
import { CambioEstadoPedido } from "./cambioEstadoPedido.js"

export class Pedido {
    constructor(comprador, items, total, moneda, direccionEntrega) {
        this.id = null
        this.comprador = comprador
        this.items = items
        this.total = total
        this.moneda = moneda
        this.direccio_entrega = direccionEntrega
        this.estado = EstadoPedido.PENDIENTE
        this.fecha_creacion = new Date()
        this.historial_estados = []
        if (this.historial_estados.length==0){
            this.agregarCambioEstado(EstadoPedido.PENDIENTE, comprador, "Creacion del pedido");
        }
    
    }



    // Hace falta hacer una conversion?
    calcularTotal() {
        return this.items.reduce((acumulador, item) => acumulador + item.subTotal(), 0)
    }
    
    actualizarEstado(nuevoEstado, quien, motivo) {
        const nuevo_estado = new CambioEstadoPedido(nuevoEstado, this, quien, motivo)
        
        this.estado = nuevo_estado
        this.agregarHistorialEstados(nuevo_estado)
        /*
        var factory_notification = new factoryNotification()        ]__ idea para realizar la notificacion al usuario
        factory_notification.crearSegunEstadoPedido(nuevoEstado)    ]   (falta saber como lo hace)
        */
    }
    
    validarStock() {
        return this.items.every(item => item.hayStockDisponible()) // Pensar un nombre mejor para hayStockDisponible()...
    }
    
    //funciones: agregarId
    
    agregarHistorialEstados(nuevoCambioEstado) {
        this.historial_estados.push(nuevoCambioEstado)
    }
}