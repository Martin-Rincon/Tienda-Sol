import {Repository} from "./repository.js";
import {ProductModel} from "../models/entities/producto.js";


class ProductosRepository  extends Repository {
    constructor() {
        super(ProductModel);
    }

    findbyPage(page, filters, sort) {
        const limit = 9

        return this.model.countDocuments(filters)
            .then(total_documents => {
                const total_pages = Math.ceil(total_documents / limit) || 1
                const last_page = Math.min(page, total_pages)

                return this.model.find(filters)
                    .limit(limit)
                    .skip((last_page - 1) * limit)
                    .sort(sort)
            })
    }

    updateQuantitySold(object) {
        const object_id = object.producto._id
        const update =  { $inc: { cantidadVendida: object.cantidad || 0 } }
        const options = { new: true }

        return this.model.findByIdAndUpdate(object_id, update, options)
    }

    decreaseStock(object) {
        const object_id = object.producto._id
        const update = { $inc: { stock: -object.cantidad } }
        const options = { new: true }

        return this.model.findByIdAndUpdate(object_id, update, options)
    }
}

export default ProductosRepository