
import {Pedido} from "../models/entities/pedido.js"


class PedidosMapper{
    map(nuevoPedidoJson, comprador, items, direccion) {
        return new Pedido(comprador, items, nuevoPedidoJson.moneda, direccion)
    }

    mapToPedidosObject(dataObjects) {
        return dataObjects.map(this.mapToPedidoObject);
    }

    mapToPedidoObject(dataObjects){
        const {comprador, items, moneda, direccionEntrega} = dataObjects
        const pedido = new Pedido(comprador, items, moneda, direccionEntrega)
        pedido.id = dataObjects.id
        return pedido;
    }

}

export default new PedidosMapper();