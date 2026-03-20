abstract class Producto{
    nombre: string;
    marca: string;
    cantidad: number;
    precio: number;

    constructor(nombre: string,marca: string,cantidad: number, precio:number){
        this.nombre=nombre;
        this.marca=marca;
        this.cantidad=cantidad;
        this.precio=precio;
    }

abstract calcularPrecioFinal(): void;
abstract mostrarInformacion(): void;
}


class electronicos extends Producto{
    calcularPrecioFinal(): void {
        let PrecioFinal= (this.precio*this.cantidad)- (this.precio * 0.1)
        console.log("El precio final es: "+ PrecioFinal);
        
    }

    mostrarInformacion(): void {
        console.log("Nombre: "+this.nombre);
        console.log("Marca: "+this.marca);
        console.log("El producto tiene un descuento de: 10%");
        
    }
}

class ropa extends Producto{
      calcularPrecioFinal(): void {
        let PrecioFinal= (this.precio*this.cantidad)- (this.precio * 0.15)
         console.log("El precio final es: "+ PrecioFinal);
        
    }

    mostrarInformacion(): void {
        console.log("Nombre: "+this.nombre);
        console.log("Marca: "+this.marca);
         console.log("El producto tiene un descuento de: 15%");
        
    }
}

class alimentos extends Producto{

        calcularPrecioFinal(): void {
        let PrecioFinal= this.precio- (this.precio * 0.12)
        console.log("El precio final es: "+ PrecioFinal);
        
    }

     mostrarInformacion(): void {
        console.log("Nombre: "+this.nombre);
        console.log("Marca: "+this.marca);
        console.log("El producto tiene un descuento de: 15%");
        
    }
}

const prod1= new electronicos("Audifonos","Sony", 1,50);
const prod2 = new ropa("Zapatos", "Nike", 2, 100);
const prod3 = new alimentos("galletas", "Oreo", 10, 2.5);

prod1.calcularPrecioFinal();
prod1.mostrarInformacion();

prod2.calcularPrecioFinal();
prod2.mostrarInformacion();

prod3.calcularPrecioFinal();
prod3.mostrarInformacion();