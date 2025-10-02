import {describe, expect, test} from '@jest/globals';
const {Usuario} = require("../../models/entities/usuario.js");

describe('Usuario', () => {
    test('Debería crear un usuario válido', () => {
        const usuario = new Usuario('Juan', 'jperez@mail.com', 1122334455, 'VENDEDOR');
        expect(usuario.nombre).toBe('Juan');
        expect(usuario.email).toBe('jperez@mail.com');
        expect(usuario.telefono).toBe(1122334455);
        expect(usuario.tipo).toBe('VENDEDOR');
    });
});
