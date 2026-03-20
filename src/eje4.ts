// abstract class Empleado {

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


abstract class Empleado{
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    abstract calcularSalario(): number;
}

class EmpleadoPorHoras extends Empleado{
    horasTrabajadas: number;
    pagoxHora: number;

    constructor(nombre: string, horasTrabajadas: number, pagoxHora: number){
        super(nombre);
        this.horasTrabajadas = horasTrabajadas;
        this.pagoxHora = pagoxHora;
    }

    calcularSalario(): number {
        return this.horasTrabajadas * this.pagoxHora;
    }
}

class EmpleadoFijo extends Empleado{
    salarioMensual: number;

    constructor(nombre:string, salarioMensual: number){
        super(nombre);
        this.salarioMensual = salarioMensual;
    }

    calcularSalario(): number {
        return this.salarioMensual;
    }
}

class EmpleadoPorComision extends Empleado{
    ventasRealizadas: number;
    porcentajeComision: number;

    constructor(nombre: string, ventasRealizadas: number, porcentajeComision: number){
        super(nombre);
        this.ventasRealizadas = ventasRealizadas;
        this.porcentajeComision = porcentajeComision;
    }

    calcularSalario(): number {
        return this.ventasRealizadas * this.porcentajeComision;
    }
}

const empleadoHoras = new EmpleadoPorHoras("Damary", 20, 3);
console.log(empleadoHoras.nombre + " gana $" + empleadoHoras.calcularSalario());

const empleadoFijo = new EmpleadoFijo("Sindy", 500);
console.log(empleadoFijo.nombre + " gana $" + empleadoFijo.calcularSalario());

const empleadoComision = new EmpleadoPorComision("Alinson", 20000, 0.2);
console.log(empleadoComision.nombre + " gana $" + empleadoComision.calcularSalario());

