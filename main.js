function contaCifre(numero) {
  if (numero > 9999) {
    return "Numero troppo grande";
  } else if (numero < 1 || !Number.isInteger(numero)) {
    return "Inserisci un numero intero positivo";
  } else {
    let cifre = numero.toString().length;
    return cifre === 1 ? "1 cifra" : `${cifre} cifre`;
  }
}

// Test
// console.log(contaCifre(9));      // 1 cifra
// console.log(contaCifre(99));     // 2 cifre
// console.log(contaCifre(12000));  // Numero troppo grande
// console.log(contaCifre(0));     // Numero non intero positivo
// console.log(contaCifre(7765));
// console.log(contaCifre(7.65)); // Numero non intero

let inserisci = Number(prompt(`Inserisci qui il numero intero positivo inferiore a 9999`)); // parseInt qui dava problemi

let numero = inserisci ;


let risultato = contaCifre(numero);
alert(risultato); // per non usare il solito console.log(risultato);
