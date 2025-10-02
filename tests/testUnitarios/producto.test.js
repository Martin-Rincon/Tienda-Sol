import {describe, expect, test} from '@jest/globals';
const {Producto} = require("../../models/entities/producto.js");


describe('Producto', () => {
    test('debería crear un producto con los datos correctos', () => {
        const producto = new Producto(1, 'Manzana', 'Fruta fresca', ['Fruta'], 10.5, 'ARS', 100, ['foto1.jpg']);
        expect(producto.titulo).toBe('Manzana');
        expect(producto.precio).toBe(10.5);
        expect(producto.categorias).toEqual(['Fruta']);
        expect(producto.activo).toBe(true);
    });

  test('debería modificar el precio', () => {
      const producto = new Producto(1, 'Manzana', 'Fruta fresca', ['Fruta'], 10.5, 'ARS', 100, ['foto1.jpg']);
      producto.modificarPrecio(15.0);
      expect(producto.precio).toBe(15.0);
  });

  test('debería cambiar el estado activo', () => {
      const producto = new Producto(1, 'Manzana', 'Fruta fresca', ['Fruta'], 10.5, 'PESO_ARG', 100, ['foto1.jpg']);
      producto.setActivo(false);
      expect(producto.activo).toBe(false);
  });

  test('debería verificar disponibilidad', () => {
      const producto = new Producto(1, 'Manzana', 'Fruta fresca', ['Fruta'], 10.5, 'ARS', 5, ['foto1.jpg']);
      expect(producto.estaDisponible(3)).toBe(true);
      expect(producto.estaDisponible(6)).toBe(false);
  });

  test('debería reducir y aumentar el stock', () => {
      const producto = new Producto(1, 'Manzana', 'Fruta fresca', ['Fruta'], 10.5, 'ARS', 10, ['foto1.jpg']);
      producto.reducirStock(2);
      expect(producto.stock).toBe(8);
      producto.aumentarStock(5);
      expect(producto.stock).toBe(13);
  });

    test('debería estar activo por defecto', () => {
        const producto = new Producto('vendedor', 'titulo', 'desc', [], 100, 'ARS', 10, ['foto.jpg']);
        expect(producto.activo).toBe(true); // Esto va a fallar, el activo es true
    });

    test('no debería estar disponible si no hay stock', () => {
        const producto = new Producto(1, 'Manzana', 'Fruta fresca', ['Fruta'], 10.5, 'ARS', 0, ['foto1.jpg']);
        expect(producto.estaDisponible(1)).toBe(false);
        (producto.setActivo(false));
        expect(producto.activo).toBe(false); // El estado activo sigue siendo true, pero no hay stock
    });
});


