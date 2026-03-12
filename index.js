
const Piramide = require('./models/Piramide')
const rl = require('readline-sync')

const aresta = Number(rl.question('Digite o valor da aresta:'))
const altura = Number(rl.question('Digite o valor da altura:'))

const piramide = new Piramide(aresta,altura)

const areaBase = piramide.calcularAreaBase()
const areaLateral = piramide.calcularAreaLateral()
const apoBase = piramide.calcularApoBase()
const apoPiramide = piramide.calcularApoPiramide()
const volume = piramide.calcularVolume()

console.log(`Valor da area da base:${areaBase.toFixed(3)}`)
console.log(`Valor da area lateral: ${areaLateral.toFixed(3)}`)
console.log(`valor da apotema da base: ${apoBase.toFixed(3)}`)
console.log(`Valor da apotema da piramide: ${apoPiramide.toFixed(3)}`)
console.log(`Valor do volume: ${volume.toFixed(3)}`)

