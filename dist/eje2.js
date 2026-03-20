"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class vehiculo {
    constructor(tipo) {
        this.tipo = tipo;
    }
}
class Carro extends vehiculo {
    mover() {
        console.log("El carro se desplaza a 40km/h");
    }
}
class moto extends vehiculo {
    mover() {
        console.log("La moto se desplaza a 20km/h");
    }
}
const carrito = new Carro("Honda");
carrito.mover();
//# sourceMappingURL=eje2.js.map