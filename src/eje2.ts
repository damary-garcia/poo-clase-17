abstract class vehiculo {

    tipo: string;

    constructor(tipo: string){
        this.tipo=tipo;
    }
abstract mover(): void;

}

class Carro extends vehiculo{
    mover(): void{
        console.log("El carro se desplaza a 40km/h");
        
    }
}

class moto extends vehiculo{
    mover(): void{
        console.log("La moto se desplaza a 20km/h");
        
    }
}

const carrito = new Carro("Honda");
carrito.mover();