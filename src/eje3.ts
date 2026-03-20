// import { parse } from "node:path";
abstract class Figura { 
abstract area(a: string, b: string): void;
// abstract perimetro(): void;

}

class rectangulo extends Figura{
    area(base: string, altura: string): void {
        const area = parseFloat(base)* parseFloat(altura);
        console.log("El area es: "+area);   
        
    }
}

class Circulo extends Figura{
    area(pi: string, r: string): void{
    const area = parseFloat(pi)* parseFloat(r);
        console.log("El area es: "+area);
    }
}

class cuadrado extends Figura{
    area(l:string): void{
        const area= parseFloat(l)*parseFloat(l)
        console.log("El area es: "+area);
        
    }
}

const rec = new rectangulo();
rec.area("2", "5")

