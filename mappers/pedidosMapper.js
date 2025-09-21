
import {Pedido} from "../models/entities/pedido.js"
import UsuariosMapper from "./usuariosMapper.js";
import {ItemPedido} from "../models/entities/itemPedido.js";
import ProductosService from "../services/productoService.js";
import {ProductoDoesNotExist} from "../errors/ProductoDoesNotExist.js";
import {Producto} from "../models/entities/producto.js";
import {Usuario} from "../models/entities/usuario.js";


class PedidosMapper{
    map(nuevoPedidoJson, comprador, items, direccion) {
        return new Pedido(comprador, items, nuevoPedidoJson.moneda, direccion)
    }

    mapToPedidosObject(dataObjects) {
        return dataObjects.map(this.mapToPedidoObject);
    }






    mapToPedidoObject(dataObjects) {
        const { moneda, direccionEntrega } = dataObjects

        const items = dataObjects.items.map(i => {
            const vendedor = new Usuario(
                i.producto.vendedor.nombre,
                i.producto.vendedor.email,
                i.producto.vendedor.telefono,
                i.producto.vendedor.tipo
            )

            const producto = new Producto(
                vendedor,
                i.producto.titulo,
                i.producto.descripcion,
                i.producto.categorias,
                i.producto.precio,
                i.producto.moneda,
                i.producto.stock,
                i.producto.fotos
            )

            return new ItemPedido(
                producto,
                i.cantidad,
                i.precio_unitario
            )
        })

        const comprador = UsuariosMapper.mapToUsuarioObject(dataObjects.comprador)
        const pedido = new Pedido(comprador, items, moneda, direccionEntrega)
        pedido.id = dataObjects.id

        return pedido
    }

}

export default new PedidosMapper();