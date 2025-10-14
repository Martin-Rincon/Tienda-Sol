class PedidosDTOs {
    pedidoToDTO(pedido) {
        return {
            "id": pedido._id,
            "comprador": pedido.compradorId,
            "items": pedido.items,
            "total": pedido.total,
            "moneda": pedido.moneda,
            "direccion_entrega": pedido.direccion_entrega
        }
    }

    pedidosToDTO(pedidos) {
        return pedidos.map(pedido => this.pedidoToDTO(pedido))
    }

    pedidoActualizadoOutPutDTO(pedido){
        return {
            "comprador": pedido.comprador._id,
            "pedidoId" : pedido._id,
            "estado": pedido.estado,
            "historial_estados": pedido.historial_estados
        }
    }
}

export default new PedidosDTOs();
