"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Pago {
    constructor(total) {
        this.total = total;
    }
}
class Efectivo extends Pago {
    ProcesarPago(efectivo) {
        let exec = parseFloat(efectivo) - parseFloat(this.total);
    }
}
class Tarjeta extends Pago {
    ProcesarPago(saldo) {
        if (saldo >= this.total) {
            let exec = parseFloat(saldo) - parseFloat(this.total);
            let nuevoSaldo = exec;
        }
        else {
        }
        console.log("Declinada");
    }
}
class TransferenciaBancaria extends Pago {
    ProcesarPago(TransferenciaBancaria) {
        let exec = parseFloat(this.total) - parseFloat(this.total);
        console.log("Cuenta a $" + exec);
    }
}
const pago1 = new Tarjeta("200");
const pago2 = new Efectivo("300");
const pago3 = new TransferenciaBancaria("350");
pago1.ProcesarPago("100");
pago2.ProcesarPago("500");
pago3.ProcesarPago("350");
//# sourceMappingURL=eje5.js.map