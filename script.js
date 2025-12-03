//Les questions//
let questions = ["Quel est le roi des animaux?", "quel est l'animal qui court le plus vite?"]

//mon tableau de réponses
let reponses = [
  "le lion",
  "le guepard"
];

/*associer chaque question à une réponse*/
/*la position de la question donnera la position de la réponse*/

    //position de la question//

questions.forEach((question,pos) => {

    console.log(pos)
    let rep=prompt(question)

    //dans rep : j' ail a réponse de l'utilisateur
    // on veut la comparer avec la reponse attentdue

    if(rep === reponses[pos]){
        console.log("Bien joué")
    }
    else{
        console.log("C'est loupé")
    }

})