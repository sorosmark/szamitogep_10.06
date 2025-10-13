export class Szamitogep {
  constructor(memoria = 1024, bekapcsolva = false) {
    this.memoria = memoria;
    this.bekapcsolva = bekapcsolva;
  }

  kapcsol() {
    this.bekapcsolva = !this.bekapcsolva;
  }

  programMasol(meretMB) {
    if (this.bekapcsolva && this.memoria >= meretMB) {
      this.memoria -= meretMB;
      return true;
    }
    return false;
  }
}