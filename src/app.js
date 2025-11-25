import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

// aqui nos encontramos con los 4 ARRAYS ANIDADOS  y dentro de el STRINGS

let pronombres = ['vuestro', 'nuestro']; 
let año = ['2025', '2024'];
let meses = ['marzo', 'febrero'];
let azul = ['.com', '.net', '.us', '.io'];



for (let p of pronombres) { // En este caso utilizamos el FOR OF para recorrer el array pronombres y obtener cada uno de sus valores realizando un bucle
  for (let a of año) {
    for (let n of meses) {
      for (let z of azul) {
        console.log(p + a + n + z); // concatenación de strings con el operador +
      }
    }
  }
}

// el resultado final se puede apreciar en la consola del navegador o en la terminal
