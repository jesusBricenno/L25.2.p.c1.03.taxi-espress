import Cl_cliente from "./CL_cliente";

export default class Cl_taxi {
  private acEdad: number=0;
  private cntCliente: number=0;
  private cntMujeresMayores: number=0;
  private menorEdad: number = 999;
  constructor(){}
  
  procesarCliente(c: Cl_cliente): void {
    if(c.sexo==2 && c.edad>=18){
      this.cntMujeresMayores++;
    }
    if (c.edad<this.menorEdad){
      this.menorEdad=c.edad;
    }
    this.cntCliente++
    this.acEdad+=c.edad;
    
    
    }

    cantidadClientesFemeninosM(): number{
      return this.cntMujeresMayores;
    }
    
    menorEdadAtendida(): number {
      return this.menorEdad;
    }
    
    promedioEdad(): number {
      return this.acEdad / this.cntCliente;
    }
    
    }
    