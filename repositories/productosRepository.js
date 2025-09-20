import path from "node:path";
import fs from "node:fs/promises";

import ProductosMapper from "../mappers/productosMapper.js";

class ProductosRepository {
    static productosPath = path.join("data", "productos.json");

    getProductos(){
        return fs.readFile(ProductosRepository.productosPath)
            .then(data => {
                const dataObjects = JSON.parse(data);

                let productos = ProductosMapper.mapToProductosObject(dataObjects);

                return productos;
            });
    }


    findById(id) {
        return this.getProductos()
            .then(productos =>{
                return productos.find(producto => producto.id === Number(id))
            })
    }

    save(producto) {
        return this.getProductos()
            .then(productos =>{
                producto.id = productos.length === 0 ? 1 : productos.length + 1;
                productos.push(producto)
                return fs.writeFile(
                    ProductosRepository.productosPath,
                    JSON.stringify(productos)
                ).then(() => producto);
            });

    }
}


export default ProductosRepository