"use strict";
// abstract class Empleado {
Object.defineProperty(exports, "__esModule", { value: true });
// horasTra: string;
// PrecioHora: string;
// comision: string;
// constructor(horasTra: string, PrecioHora: string, comision: string){
//     this.horasTra=horasTra;
//     this.PrecioHora= PrecioHora;
//     this.comision= comision;
// }
// abstract calcularSalario(a: string, b: string) : void;
// }
// class EmpleadoHoras extends Empleado{
//     calcularSalario(horasTra: string, PrecioHora: string): void {
//         const salarioPorHoras= parseFloat(horasTra)* parseFloat(PrecioHora);
//         console.log(salarioPorHoras);
//     }
// }
// class EmpleadoFijo extends Empleado{
//     calcularSalario(salario: string): void {
//         console.log("El salario es: "+ salario);
//     }
// }
// class EmpleadoComision extends Empleado{
//     calcularSalario(Salario: string, Porsentaje: string): void {
//         const salarioPorComision= parseFloat(Salario)* parseFloat(this.comision);
//         console.log(salarioPorComision);
//     }
// }
// const sal1 = new EmpleadoHoras("10", "5", "0");
// sal1.calcularSalario;
class Empleado {
    constructor(nombre) {
        this.nombre = nombre;
    }
}
class EmpleadoPorHoras extends Empleado {
    constructor(nombre, horasTrabajadas, pagoxHora) {
        super(nombre);
        this.horasTrabajadas = horasTrabajadas;
        this.pagoxHora = pagoxHora;
    }
    calcularSalario() {
        return this.horasTrabajadas * this.pagoxHora;
    }
}
class EmpleadoFijo extends Empleado {
    constructor(nombre, salarioMensual) {
        super(nombre);
        this.salarioMensual = salarioMensual;
    }
    calcularSalario() {
        return this.salarioMensual;
    }
}
class EmpleadoPorComision extends Empleado {
    constructor(nombre, ventasRealizadas, porcentajeComision) {
        super(nombre);
        this.ventasRealizadas = ventasRealizadas;
        this.porcentajeComision = porcentajeComision;
    }
    calcularSalario() {
        return this.ventasRealizadas * this.porcentajeComision;
    }
}
const empleadoHoras = new EmpleadoPorHoras("Damary", 20, 3);
console.log(empleadoHoras.nombre + " gana $" + empleadoHoras.calcularSalario());
const empleadoFijo = new EmpleadoFijo("Sindy", 500);
console.log(empleadoFijo.nombre + " gana $" + empleadoFijo.calcularSalario());
const empleadoComision = new EmpleadoPorComision("Alinson", 20000, 0.2);
console.log(empleadoComision.nombre + " gana $" + empleadoComision.calcularSalario());
//# sourceMappingURL=eje4.js.map