
const Piramide = require('../models/Piramide')

describe('Programa de testes da piramide:',()=>{
    test('Testando o calculo da area da base',()=>{
        const piramide = new Piramide(2,2)
        const resultado = 10.392            //5.196 * 2 = 10.392
        expect(piramide.calcularAreaBase()).toBeCloseTo(resultado,3)
    })
    test('Testando o calculo da area lateral',()=>{
        const piramide = new Piramide(2,2)
        const resultado = 15.874
        expect(piramide.calcularAreaLateral()).toBeCloseTo(resultado,3)
    })

    test('Testando o calculo do apotema da base:',()=>{ // m
        const piramide = new Piramide(2,2)
        const resultado = 1.732
        expect(piramide.calcularApoBase()).toBeCloseTo(resultado,3)
    })

    test('Testando o calculo do apotema da piramide',()=>{ // g
        const piramide = new Piramide(2,2)
        const resultado = 2.646 
        expect(piramide.calcularApoPiramide()).toBeCloseTo(resultado,3)
    })

    test('Testando calculo do volume',()=>{
        const piramide = new Piramide(2,2)
        const resultado = 6.928
        expect(piramide.calcularVolume()).toBeCloseTo(resultado,3)
    })
})
