"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// import { parse } from "node:path";
class Figura {
}
class rectangulo extends Figura {
    area(base, altura) {
        const area = parseFloat(base) * parseFloat(altura);
        console.log("El area es: " + area);
    }
}
class Circulo extends Figura {
    area(pi, r) {
        const area = parseFloat(pi) * parseFloat(r);
        console.log("El area es: " + area);
    }
}
class cuadrado extends Figura {
    area(l) {
        const area = parseFloat(l) * parseFloat(l);
        console.log("El area es: " + area);
    }
}
const rec = new rectangulo();
rec.area("2", "5");
//# sourceMappingURL=eje3.js.map