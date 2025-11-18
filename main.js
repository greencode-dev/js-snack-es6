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

/*
    Snack2
    Creo un array di oggetti di squadre di calcio.
    Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
    Il nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
    Per ogni elemento dell'array, genera numeri random al posto degli 0 nelle proprietà “punti fatti” e “falli subiti”.
    Infine, crea un nuovo array di stringhe in cui vengono pushiati solo i nomi delle squadre.
*/

console.log('\n--- SNACK 2 ---');

const squadre = [
  { nome: 'Napoli', punti_fatti: 0, falli_subiti: 0 },
  { nome: 'Juventus', punti_fatti: 0, falli_subiti: 0 },
  { nome: 'Inter', punti_fatti: 0, falli_subiti: 0 },
  { nome: 'Milan', punti_fatti: 0, falli_subiti: 0 },
];

const getRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Creo un nuovo array per le squadre aggiornate
const squadreAggiornate = [];
for (let i = 0; i < squadre.length; i++) {
  const squadra = squadre[i];
  // Creo un nuovo oggetto per non modificare l'originale
  const squadraAggiornata = {
    nome: squadra.nome,
    punti_fatti: getRandomNumber(50, 100),
    falli_subiti: getRandomNumber(300, 600),
  };
  squadreAggiornate.push(squadraAggiornata);
}

console.log('Squadre con punti e falli random:');
console.log(squadreAggiornate); // Risultato finale Snack 2

// Creo un nuovo array per i soli nomi
const nomiSquadre = [];
for (let i = 0; i < squadreAggiornate.length; i++) {
  const squadra = squadreAggiornate[i];
  nomiSquadre.push(squadra.nome);
}
console.log('Array con solo i nomi delle squadre:', nomiSquadre); // Mantengo il log

// --- Stampa in HTML (Snack 2) ---
outputContainer.innerHTML += `
    <div class="snack">
        <h2>Snack 2: Squadre di calcio</h2>
        <h3>Squadre con punti e falli generati casualmente:</h3>
        <ul>
            ${squadreAggiornate
              .map(
                (squadra) => `
                <li>
                    <strong>${squadra.nome}</strong> (Punti: ${squadra.punti_fatti}, Falli Subiti: ${squadra.falli_subiti})
                </li>`
              )
              .join('')}
        </ul>
        
        <h3>Nuovo array con solo i nomi:</h3>
        <p>${nomiSquadre.join(', ')}</p>

    </div>
`;

/*
    BONUS
    Nello snack 2, invece di pushare le stringhe, pushate un NUOVO oggetto che conterrà: il nome della squadra e i falli subiti.
*/

console.log('\n--- BONUS SNACK 2 ---');

// Creo un nuovo array per gli oggetti con nome e falli
const squadreNomiFalli = [];
for (let i = 0; i < squadreAggiornate.length; i++) {
  const squadra = squadreAggiornate[i];
  const nuovoOggetto = {
    nome: squadra.nome,
    falli_subiti: squadra.falli_subiti,
  };
  squadreNomiFalli.push(nuovoOggetto);
}

console.log('Nuovo array con solo nome e falli subiti:');
console.log(squadreNomiFalli); // Mantengo il log

// --- Stampa in HTML (BONUS) ---
outputContainer.innerHTML += `
    <div class="snack">
        <h2>Bonus Snack 2: Nomi e falli subiti</h2>
        <ul>
            ${squadreNomiFalli
              .map(
                (squadra) => `
                <li><strong>${squadra.nome}</strong> (Falli Subiti: ${squadra.falli_subiti})</li>`
              )
              .join('')}
        </ul>
    </div>
`;
