class PedidosRepository {
    constructor() {
        this.pedidos = []
        this.ultimo_id = 1
    }

    findById(id) {
        return this.pedidos.find(pedido => pedido.id === id)
    }

    save(pedido) {
        pedido.id = this.ultimo_id++
        this.pedidos.push(pedido)

        return pedido
    }

    findByUserId(userId) {
        return this.pedidos.filter(p => p.comprador.getId() === userId)
    }

    deleteById(id) {
        const index = this.pedidos.findIndex(pedido => pedido.id === id)
        if (index !== -1) {
            const pedidoEliminado = this.pedidos.splice(index, 1)[0]
            return pedidoEliminado
        }
        return null
    }

    update(idPedido, usuario, nuevoEstado, motivo,) {
        const indice = this.pedidos.findIndex(p => p.id === idPedido);
        if (indice === -1) {
            return null
        }
        const pedido = this.pedidos[indice]
        pedido.actualizarEstado(nuevoEstado, usuario, motivo)
        this.pedidos[indice] = pedido
        return pedido
    }
}

export default PedidosRepository