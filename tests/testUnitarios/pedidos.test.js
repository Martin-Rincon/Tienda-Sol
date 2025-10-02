// tests/testUnitarios/pedidos.test.js
import {beforeEach, describe, expect, test} from '@jest/globals';
import {Usuario} from "../../models/entities/usuario.js";
import {Producto} from "../../models/entities/producto.js";
import {DireccionEntrega} from "../../models/entities/direccionEntrega.js";
import {ItemPedido} from "../../models/entities/itemPedido.js";
const {Pedido} = require("../../models/entities/pedido.js");

describe('Pedido', () => {
    let vendedor, comprador, direccion1, direccion2, producto1, itemPedido1, itemPedido2, itemsPedidos;

    beforeEach(() => {
        vendedor = new Usuario('Juan', 'jperez@mail.com', 1122334455, 'VENDEDOR');
        comprador = new Usuario('Hernando', 'hernanapa@hotmail.com', 1134332345, 'COMPRADOR');
        direccion1 = new DireccionEntrega("Calle Falsa 123", 1232, 2, "E", 1188, "Ciudad", "Provincia", "País", 123232112, -23232312);
        direccion2 = new DireccionEntrega("Calle Falsa 123", 2, 3,'A', 1188, "Ciudad", "Provincia", "País", 123232112, -23232312);
        producto1 = new Producto(vendedor, "Remera playera", "Es una remera playera", ["Remera", "Playa"], 12231, "PESO_ARG", 12, ["foto jpg fachera facherita"]);
        itemPedido1 = new ItemPedido(producto1, 10);
        itemPedido2 = new ItemPedido(producto1, 2);
        itemsPedidos = [itemPedido1, itemPedido2];
    });
  /*  test('debería crear un pedido valido', () => {
        const pedido = new Pedido(comprador, itemsPedidos, 'PESO_ARG', direccion1);
        expect(pedido.itemsPedidos.length).toBe(2);
        expect(pedido.estado).toBe('PENDIENTE');
    });

    test('debería calcular el total correctamente', () => {
        const pedido = new Pedido(comprador, [{productoId: 'p1', cantidad: 2, precio: 100}, {productoId: 'p2', cantidad: 1, precio: 50}], 'PESO_ARG', 'dir1');
        expect(pedido.calcularTotal()).toBe(250);
    });

    test('debería cambiar el estado del pedido', () => {
        const pedido = new Pedido(comprador, 'cliente3', [{productoId: 'p1', cantidad: 1, precio: 100}], 'pendiente');
        pedido.cambiarEstado('entregado');
        expect(pedido.estado).toBe('entregado');
    });

    test('no debería crear pedido sin productos', () => {
        expect(() => new Pedido(comprador, [], "PESO_ARG", direccion1)).toThrow();
    });

    test('no debería crear pedido con cantidad negativa', () => {
        expect(() => new Pedido('id5', 'cliente5', [{productoId: 'p1', cantidad: -1, precio: 100}], 'pendiente')).toThrow();
    });

    test('no debería crear pedido con precio negativo', () => {
        expect(() => new Pedido('id6', 'cliente6', [{productoId: 'p1', cantidad: 1, precio: -100}], 'pendiente')).toThrow();
    });

    test('debería exponer los productos correctamente', () => {
        const productos = [{productoId: 'p1', cantidad: 2, precio: 100}];
        const pedido = new Pedido('id7', 'cliente7', productos, 'pendiente');
        expect(pedido.productos).toEqual(productos);
    });

    test('debería exponer el id correctamente', () => {
        const pedido = new Pedido('id8', 'cliente8', [{productoId: 'p1', cantidad: 1, precio: 100}], 'pendiente');
        expect(pedido.id).toBe('id8');
    });

    test('debería exponer el clienteId correctamente', () => {
        const pedido = new Pedido('id9', 'cliente9', [{productoId: 'p1', cantidad: 1, precio: 100}], 'pendiente');
        expect(pedido.clienteId).toBe('cliente9');
    });

    test('debería exponer el estado correctamente', () => {
        const pedido = new Pedido('id10', 'cliente10', [{productoId: 'p1', cantidad: 1, precio: 100}], 'pendiente');
        expect(pedido.estado).toBe('pendiente');
    });
    */
});







