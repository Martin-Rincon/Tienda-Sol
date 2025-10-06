import fs from "node:fs/promises";
import {Repository} from "./repository.js";
import {OrderModel} from "../models/entities/pedido.js"
import {Producto} from "../models/entities/producto.js";


class PedidosRepository extends Repository {
    constructor() {
        super(OrderModel);
    }

    findByUserId(userId) {
        return this.model.find({comprador: userId})
    }

    update(idPedido, usuario, nuevoEstado, motivo,) {

        return this.model.findById(idPedido)
            .then( pedido=>{
                pedido.actualizarEstado(nuevoEstado, usuario, motivo)
                return pedido.save()

            })
        //TODO
    }

}

export default PedidosRepository