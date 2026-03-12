class Piramide{
    constructor(aresta,altura){
        this.aresta = aresta
        this.altura = altura
    }

    calcularAreaBase(){
        return 3 * 1.732 * (this.aresta * this.aresta / 2)
    }

    calcularAreaLateral(){
        return 3 * this.aresta * this.calcularApoPiramide()
    }

    calcularApoBase(){ // m
        return this.aresta * (1.732 / 2)
    }

    calcularApoPiramide(){ // g
        return Math.sqrt((this.altura * this.altura) + (this.calcularApoBase() * this.calcularApoBase()))
    }

    calcularVolume(){
        return (1/3) * this.calcularAreaBase() * this.altura
    }
}

module.exports = Piramide