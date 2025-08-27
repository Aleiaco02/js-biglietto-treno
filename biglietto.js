// Chiediamo all'utente i dati
let km = parseFloat(prompt("Quanti chilometri vuoi percorrere?"));
let eta = parseInt(prompt("Quanti anni hai?"));
console.log("numero km", km);
console.log("età", eta);

// Prezzo base al km
const prezzoKm = 0.21;

// Calcolo prezzo base
let prezzo = km * prezzoKm;

// Applicazione sconti
if (eta < 18) {
    prezzo = prezzo * 0.8; // 20% di sconto
} else if (eta > 65) {
    prezzo = prezzo * 0.6; // 40% di sconto
}

// Formattazione del prezzo a due decimali
prezzo = prezzo.toFixed(2);

// Output del prezzo finale
alert("Il prezzo del biglietto è: €" + prezzo);
console.log("prezzo scontato", prezzo);