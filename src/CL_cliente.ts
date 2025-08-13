export default class Cl_cliente {
  private _nombre: string = "";
  private _tipoServicio: number = 0;
  private _edad: number = 0;
  private _sexo: number = 0;

  constructor(n: string, tS: number, e: number, s: number) {
    this.nombre = n;
    this.tipoServicio = tS;
    this.edad = e;
    this.sexo = s;
  }
   set nombre(value: string){
      this._nombre = value;
    }

    get nombre(): string {
  return this._nombre;
}
    set tipoServicio(tS: number){
  this._tipoServicio = tS;
}
    get tipoServicio(): number {
  return this._tipoServicio;
}
    set edad(e: number){
  this._edad = +e;
}
    get edad():number {
  return this._edad;
}
    set sexo(s: number) {
  this._sexo = +s;
}
    get sexo(): number {
  return this._sexo;
} 
    }
