import { Szamitogep } from "./szamitogep.js";
const gep1 = new Szamitogep();
const gep2 = new Szamitogep(2048, false); 

gep1.kapcsol();

const eredmeny1 = gep1.programMasol(800);  
const eredmeny2 = gep1.programMasol(400);  
const eredmeny3 = gep2.programMasol(1);   


console.log("Gép1, 800 MB program másolás:", eredmeny1);
console.log("Gép1, 400 MB program másolás:", eredmeny2);
console.log("Gép2, 1 MB program másolás:", eredmeny3);