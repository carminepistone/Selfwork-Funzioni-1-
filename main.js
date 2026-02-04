function giocoDadi(tiri) {
  let giocatore1 = 0;
  let giocatore2 = 0;


  for (let i = 0; i < tiri;  i++) {
      let giocatore1Tiro = Math.floor(Math.random() * (6 - 1) + 1);
      let giocatore2Tiro = Math.floor(Math.random() * (6 - 1) + 1);


      giocatore1 = giocatore1 + giocatore1Tiro

      giocatore2 = giocatore2 + giocatore2Tiro
  }

  if(giocatore1  > giocatore2){
      return `giocatore 1 ha vinto con punteggio ${giocatore1}`
  }else if (giocatore2 > giocatore1){
      return `giocatore 2 ha vinto con punteggio ${giocatore2}`
  }else {
      return `pareggio con un punteggio di ${giocatore1}`
  }

}


let tiri = Number(prompt("Tiri da effettuare"))

let risultato = giocoDadi(tiri)
console.log (risultato);