import path from "node:path";
import fs from "node:fs/promises";
import ProductosMapper from "../mappers/productosMapper.js";
import PedidosMapper from "../mappers/pedidosMapper.js";

class PedidosRepository {
    static pedidosPath = path.join("data", "pedidos.json");

    getPedidos(){
        return fs.readFile(PedidosRepository.pedidosPath)
            .then(data => {
                const dataObjects = JSON.parse(data);

                let pedidos = PedidosMapper.mapToPedidosObject(dataObjects);

                return pedidos;
            });
    }

    findById(id) {
        return this.getPedidos()
            .then(pedidos => {
                return pedidos.find(pedido => pedido.id === Number(id))
            })

    }

    save(pedido) {
        return this.getPedidos()
            .then(pedidos=>{
                pedido.id = pedidos.length === 0 ? 1 : pedidos.length + 1;
                pedidos.push(pedido)
                return fs.writeFile(
                    PedidosRepository.pedidosPath,
                    JSON.stringify(pedidos))
                    .then(()=>pedido)}
            );
    }

    findByUserId(userId) {
        return this.getPedidos()
            .then(pedidos =>{
                return pedidos.filter(p => p.comprador.id === Number(userId))
            })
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
        return this.getPedidos()
            .then(pedidos =>{
                const indice = pedidos.findIndex(p => p.id === Number(idPedido));
                if (indice === -1) {
                    return null
                }
                const pedido = pedidos[indice]
                pedido.actualizarEstado(nuevoEstado, usuario, motivo)
                pedidos[indice] = pedido

                return fs.writeFile(
                    PedidosRepository.pedidosPath,
                    JSON.stringify(pedidos)
                ).then(() => pedido);
            })

    }
}

export default PedidosRepository