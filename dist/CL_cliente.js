export default class Cl_cliente {
    constructor(n, tS, e, s) {
        this._nombre = "";
        this._tipoServicio = 0;
        this._edad = 0;
        this._sexo = 0;
        this.nombre = n;
        this.tipoServicio = tS;
        this.edad = e;
        this.sexo = s;
    }
    set nombre(value) {
        this._nombre = value;
    }
    get nombre() {
        return this._nombre;
    }
    set tipoServicio(tS) {
        this._tipoServicio = tS;
    }
    get tipoServicio() {
        return this._tipoServicio;
    }
    set edad(e) {
        this._edad = +e;
    }
    get edad() {
        return this._edad;
    }
    set sexo(s) {
        this._sexo = +s;
    }
    get sexo() {
        return this._sexo;
    }
}
