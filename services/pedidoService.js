export class pedidoService {
    constructor(pedidoRepository, usuarioService) {
        this.pedidoRepository= pedidoRepository,
        this.usuarioService= usuarioService
    }

    crearPedido(nuevoPedidoJson) {
        const nuevoPedido = new Pedido(
            nuevoPedidoJson.comprador,
            nuevoPedidoJson.items,
            nuevoPedidoJson.moneda,
            nuevoPedidoJson.direccionEntrega    
        )

        const pedidoGuardado = this.pedidoRepository.save(nuevoPedido)
        
        return pedidoGuardado
    
    }
    /*
    cancelarPedido(idPedido){
        const pedido = this.pedidoRepository.delete(idPedido)
        
    } */

    buscarPedido(id){
        const pedidoBuscado = this.pedidoRepository.findByid(id)
        return pedidoBuscado
    }
}