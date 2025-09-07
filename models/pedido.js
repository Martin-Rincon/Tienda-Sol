 export class Pedido {
    constructor(comprador, items, total, moneda, direccioEntrega, estado, historialEstados) {
        this.id
        this.comprador = comprador
        this.items = items
        this.total =  total
        this.moneda = moneda
        this.direccio_entrega = direccioEntrega
        this.estado // = estado
        this.fecha_creacion = new Date()
        this.historial_estados = historialEstados
    }



   calcularTotal(){

   }
   
   actualizarEstado(nuevoEstado, usuario, motivo){

   }

   validarStock(){
    
   }
   //funciones: agregarId a
}