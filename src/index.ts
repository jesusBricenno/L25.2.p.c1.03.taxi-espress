import Cl_cliente from "./CL_cliente.js";
import Cl_taxi from "./CL_taxi.js";
let taxi = new Cl_taxi();

let cliente1: Cl_cliente = new Cl_cliente("juan",2,20,1);
let cliente2: Cl_cliente = new Cl_cliente("ana",1,19,2);
let cliente3: Cl_cliente = new Cl_cliente("lin",2,18,2);
let cliente4: Cl_cliente = new Cl_cliente("maria",1,15,2);

taxi.procesarCliente(cliente1);
taxi.procesarCliente(cliente2);
taxi.procesarCliente(cliente3);
taxi.procesarCliente(cliente4);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML =
        `Cantidad de clientes femeninos mayores de edad: ${taxi.cantidadClientesFemeninosM()}<br>` +
        `La Menor edad atendida fue: ${taxi.menorEdadAtendida()}<br>` +
        `El Promedio de edad de los clientes: ${taxi.promedioEdad()}`;
      
} 