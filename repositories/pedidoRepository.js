export class PedidoRepository {
    constructor() {
        this.pedidos = [] 
        this.nextId = 1 // Contador para asignar IDs únicos
    }

    save(pedido){
        pedido.id = this.nextId++
        this.pedidos.push(pedido)
        return pedido
    }

    delete(id){
        const indice = this.pedidos.findIndex(pedido => pedido.id === id)
        if(indice === -1) return null
        const pedido = this.pedidos[indice]
        this.pedidos.splice(indice, 1)
        return pedido
    }
    
    findById(id){
        return this.pedidos.find(pedido => pedido.id === id)
    }
    
}