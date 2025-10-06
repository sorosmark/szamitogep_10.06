export class Szamitogep{
    constructor (memoria = 1024, bekapcsolva = false) {
        this._memoria = memoria
        this._bekapcsolva = bekapcsolva
    }

    get memoria() {
        return this._memoria
    }
    set memoria(memoria) {
        this._memoria = memoria
    }

    get programMasol() {
        return this._programMasol
    }
    set programMasol(programMeret) {
        this._programMasol = programMeret
    }

    kapcsol() {
        return bekapcsolva = true
    }

    programMasol() { 
        return this._tankmeret / this._fogyasztas * 100; 
    } 
}