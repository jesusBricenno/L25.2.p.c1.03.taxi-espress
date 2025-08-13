export default class Cl_taxi {
    constructor() {
        this.acEdad = 0;
        this.cntCliente = 0;
        this.cntMujeresMayores = 0;
        this.menorEdad = 999;
    }
    procesarCliente(c) {
        if (c.sexo == 2 && c.edad >= 18) {
            this.cntMujeresMayores++;
        }
        if (c.edad < this.menorEdad) {
            this.menorEdad = c.edad;
        }
        this.cntCliente++;
        this.acEdad += c.edad;
    }
    cantidadClientesFemeninosM() {
        return this.cntMujeresMayores;
    }
    menorEdadAtendida() {
        return this.menorEdad;
    }
    promedioEdad() {
        return this.acEdad / this.cntCliente;
    }
}
