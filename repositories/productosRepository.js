import {Repository} from "./repository.js";
import {ProductModel} from "../models/entities/producto.js";


class ProductosRepository  extends Repository {
    constructor() {
        super(ProductModel);
    }

    findbyPage(pagina, filtros, ordenamiento) {
        const limit = 3
        return this.model.find(filtros)
            .limit(limit)
            .skip((pagina - 1) * limit)
            .sort(ordenamiento)
    }
    /*
    updateQuantitySold(object) {
       this.model.findByIdAndUpdate(object.producto,{ $inc: { cantidadVendida: Number(object.cantidad) }}, { new: true })

    }*/
    updateQuantitySold(object) {
        // Fire-and-forget pero loguea errores
        this.model.findByIdAndUpdate(
            object.producto,
            { $inc: { cantidadVendida: Number(object.cantidad) || 0 } },
            { new: true }
        )
            .then(productoActualizado => {
                if (!productoActualizado) {
                    console.warn("No se encontró el producto con id:", object.producto);
                } else {
                    console.log("CantidadVendida actualizada para:", object.producto);
                }
            })
            .catch(err => console.error("Error actualizando cantidadVendida:", err));
    }

    async decreaseStock(object) {
        await this.model.findByIdAndUpdate(
            object.producto._id,
            {$inc: {stock: -object.cantidad}},
            {new: true}
        )
        /*    .then(productoActualizado => {
                if (!productoActualizado) {
                    console.warn("No se encontró el producto con id:", object.producto);
                } else {
                    console.log("Actualizacion de stock realizada:", object.producto);
                }
            })
            .catch(err => console.error("Error actualizando stock:", err));*/
    }
}

export default ProductosRepository