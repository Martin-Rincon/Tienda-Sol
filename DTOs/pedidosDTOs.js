export function pedidoToDTO(pedido){
    return {
        "comprador": pedido.compradorId(),
        "items": pedido.items,
        "total":pedido.total,
        "moneda": pedido.moneda,
        "direccion_entrega": pedido.direccion_entrega
    }
}
