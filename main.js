/*
    SETUP
    Seleziono l'elemento principale dove verranno stampati tutti i risultati.
*/
const outputContainer = document.getElementById('output');

/*
    Snack 1
    Creo un array di oggetti:
    Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
    Stampa a schermo la bici con peso minore.
*/

console.log('--- SNACK 1 ---');

const biciDaCorsa = [
  {
    nome: 'Bianchi Oltre XR4',
    peso: 7.2,
  },
  {
    nome: 'Pinarello Dogma F12',
    peso: 6.8,
  },
  {
    nome: 'Trek Emonda SLR',
    peso: 6.5,
  },
  {
    nome: 'Specialized Tarmac SL7',
    peso: 6.7,
  },
];

// Inizializzo una variabile con il primo oggetto dell'array
// Farà da termine di paragone iniziale
let biciPiuLeggera = biciDaCorsa[0];

// Ciclo su tutte le bici a partire dalla seconda (indice 1)
for (let i = 1; i < biciDaCorsa.length; i++) {
  const biciCorrente = biciDaCorsa[i];
  // Se la bici corrente ha un peso minore di quella salvata,
  // la sostituisci.
  if (biciCorrente.peso < biciPiuLeggera.peso) {
    biciPiuLeggera = biciCorrente;
  }
}

console.log('La bici più leggera è:');
console.log(biciPiuLeggera); // Risultato finale Snack 1

// --- Stampa in HTML (Snack 1) ---
outputContainer.innerHTML += `
    <div class="snack">
        <h2>Snack 1: La bici più leggera</h2>
        <p>La bici con il peso minore è:</p>
        <ul>
            <li><strong>Nome:</strong> ${biciPiuLeggera.nome}</li>
            <li><strong>Peso:</strong> ${biciPiuLeggera.peso} kg</li>
        </ul>
    </div>
`;
