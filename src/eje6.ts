abstract class notificacion{
    // mensaje: string;

    // constructor(mensaje: string){
    //     this.mensaje=mensaje;
    // }

    abstract enviar(): void;
}

class Email extends notificacion{
    enviar(): void {

       console.log("correo: damary0107@gmail.com");
       console.log("asunto: Tarea");
       console.log(" Bla bla bla bla");
       
       
        
        
    }
}

class SMS extends notificacion{
    enviar(): void {
        console.log("Tu codigo de verificación es: 456-372");
        
        
    }
}

class WhatsApp extends notificacion{
    enviar(): void {
        console.log("Hola Damary, ¿Cómo estas?");
        
    }
}

const mens1= new WhatsApp();
mens1.enviar();

const mens2= new Email();
mens2.enviar();

const mens3= new SMS();
mens3.enviar();