"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Transporte {
    constructor(distancia) {
        this.distancia = distancia;
    }
}
class Taxi extends Transporte {
    calcularCosto(recorrido) {
        let costo = parseFloat(recorrido) * 1.25;
        console.log("El costo de su viaje es de: $" + costo);
    }
}
class Bus extends Transporte {
    calcularCosto(recorrido) {
        let costo = parseFloat(recorrido) * 0.10;
        console.log("El costo de su viaje es de: $" + costo);
    }
}
class Uber extends Transporte {
    calcularCosto(recorrido) {
        let costo = parseFloat(recorrido) * 0.75;
        console.log("El costo de su viaje es de: $" + costo);
    }
}
const viaje1 = new Taxi("5");
const viaje2 = new Bus("5");
const viaje3 = new Uber("5");
viaje1.calcularCosto("5");
viaje2.calcularCosto("5");
viaje3.calcularCosto("5");
//# sourceMappingURL=eje7.js.map