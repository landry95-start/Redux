import React, { useState, } from 'react'


const App = () => {

    //On cree la store (la memoire centrale)

    const[store, setStore]= useState({
        counter : 0
    });

    //On cree le reducer qui contient l'ensemble des regles de modification

    function reducer(state, action) {
        switch(action.type){
            case "INCREMENT" : 
                return {
                    ...state,
                    counter : state.counter + 1
                }

            case "DECREMENT" :
                return {
                    ...state,
                    counter : state.counter - 1
                }

            case "RESET" :
                return {
                    ...state,
                    counter : 0
                }

            default :
                return state;
        }
    }

    //la fonction dispath qui va recevoir l'action et appelle le reducer

    function dispatch(action) {
        const newState = reducer (store, action);
        setStore(newState);
    }



  return (
    <div style={{display:'flex', gap:'2rem'}}>

        <div>{store.counter}</div>
        <button onClick={()=> dispatch({
            type : "INCREMENT"
        })}>
            Ajouter
        </button>
        <button onClick={()=> dispatch({
            type : "DECREMENT"
        })}>
            Diminuer
        </button>
        <button onClick={()=> dispatch({
            type : "RESET"
        })}>Mettre a 0</button>
    </div>
  )
};

export default App


/*

    Exercice :

On cree une application qui possede une donnee globale

counter = 0;

On veut pouvoir :

augmenter le compteur
diminuer le compteur
remettre à zéro


    Definition des actions on a :

"INCREMENT"  --> Ajouter
"DECREMENT"  --> Diminuer
"RESET"      --> Rendre a 0

NB : l'Action ne modifie rien elle informe juste ce que l'utilisateur veut faire et en fonction de l'action
les regles de modifications se mettent en place.


Comme on le constate quand on clique sur le bouton, store ne change pas de valeur. On sous entend que React ne suit
pas la variable javascript qui a change.

Souvent on fait :

const [count, setCount] = useState(0)

setCount(1)

setCount previens React que la variable a change et ce dernier memorise la nouvelle valeur et relance le composant
puis met a jour le DOM et l'ecran change.


Avec store tu fais :

store = ...
javascript change la valeur mais React ne recoit pas la nouvelle valeur.

Redux ne fait pas que changer la valeur apres une action

il dispose d'un syteme qui permet de prevenir React ainsi que les composants abonnes au store et utilisant la donnee
que la valeur a change


Avant : 

return {
    ...state,
    counter : state.counter - 1
}

javascript copie l'objet puis il fait :

counter : counter_ancien_objet - 1 // on obtient une nouvelle valeur mais le counter de l'ancien objet ne change pas

Donc js lit la valeur de l'ancien objet pour obtenir le nouvel objet. Il ne modifie pas l'ancien objet

mais quand tu fais :

return {
    ...state,
    counter : state.counter = 0
}

Le = dit :

Modifie state.counter.

Ce n'est plus un simple calcul, c'est une affectation.

cela signifie :

Va dans l'objet state et remplace la valeur de counter par 0.
 
la tu modifie directement donc tu ecrases l'ancienne valeur de count de ce fait on n'a un nouvel objet mais 
l'ancien n'existe plus et redux ne peux pas comparer l'acien etat et le nouvel etat.



Le vrai déclic

Regarde ces deux lignes :

const a = 5;
const b = a + 1;

Ici :

a reste 5.
b vaut 6.

Le reducer fait exactement la même chose :

ancienCounter = state.counter;

nouveauCounter = ancienCounter + 1;

Puis il construit un nouvel objet avec nouveauCounter.

        Pourquoi la comparaison de l'ancien state et du nouveau state est necessaire ?

La triple egalite (===)

Comment fonctionne la triple egalite avec les types primitifs ?

    Les types primitifs sont :
        Number
        string
        boolean
        null
        undefined
        ...

    La tripe egalite compare la valeur et le type de chaque 

    Exemple :

const a = 5;
const b = 5;

console.log(a === b); // true

const a = 5;
const b = 10;

console.log(a === b); //  false

Avec les objets c'est differents car la comparaison se fait au niveau de l'adresse memoire

Quand tu fais :

const personn1 = {
    nom : "Landry";
}

personne1 ne contient pas directement l'objet mais l'adresse memoire de l'objet cree.

Exemple 2:

const personn2 = {
    nom : "Landry";
}

Personne2 contient l'adresse memoire de l'objet. Puis vient la comparaison :

personne1 === personne2 // false car ils n'ont pas la meme adresse memoire


Pourquoi React adore créer de nouveaux objets ?

Supposons :

const ancienState = {
    counter:0
};

En mémoire :

Adresse 500

{
   counter:0
}

Puis le reducer retourne :

{
    ...ancienState,
    counter:1
}

JavaScript crée un nouvel objet.

En mémoire :

Adresse 700

{
   counter:1
}

Maintenant Redux fait :

ancienState === nouveauState

Il compare :

500 === 700

↓

false

Redux sait immédiatement :

"Le state a changé."


Si on modifie directement l'objet

Imaginons :

ancienState.counter = 1;

L'objet reste :

Adresse 500

{
   counter:1
}

Puis :

const nouveauState = ancienState;

Les deux variables pointent vers :

500

Donc :

ancienState === nouveauState

devient :

500 === 500

↓

true

Pour Redux :

"C'est le même objet."

Alors qu'en réalité le contenu a changé.


La règle à retenir
Types primitifs (number, string, boolean, etc.) : === compare directement les valeurs (et elles doivent aussi être du même type).
Objets et tableaux : === compare les références (les adresses mémoire), pas le contenu.

C'est l'un des piliers sur lesquels reposent React, Redux et même des optimisations comme React.memo().


Maintenant voyons comment React est prevenu quand le store est modifie ainsi que les composants qui utilisent la donnee
qui a ete modifiee.


Imaginons que tu es dans une entreprise et tres souvent il y'a des coupures d'eau et maintenant dans l'entreprise,
il y'a des personnes qui aimeraient etre prevenus quand il y'a coupure d'eau.

Qu'est-ce que tu fais ? Tu dresses la liste de l'ensemble de personne qui aimerait etre prevenu quand il y'a coupure d'eau

Au debut la liste est vide. Quand une personne veut etre prevenu on l'ajoute dans la liste

C'est le meme principe avec React

on cree une liste :

const listeners = [];

le composant Counter par exemple veut etre prevenu quand une donne du store change, on l'ajoute dans la liste

listeners.push(Counter);

Étape 2 : Le Store change

L'utilisateur clique :

dispatch({
    type: "INCREMENT"
});

Le reducer retourne :

{
    counter: 1
}

Le Store devient :

store = reducer(store, action);

Mais cette fois, Redux ne s'arrête pas là.

Il fait ensuite :

listeners.forEach(listener => {
    listener();
});

le tableau contient les composants or les composants sont en fait les fonctions

d'ou listener() donc chaque composant qui est en fait une fonction est appelle.

Par exmple on :

function Counter () {
    console.log("l'eau a ete coupe");
}

Puis Counter aimerait etre prevenu, alors tu fais :

listeners.push(Counter)

Ensuite :

listeners.forEach(listener => {
    listener();
});

que contient listeners : Counter

puis la ligne : listener()

Donc le composant est execute 

Resultat :  l'eau a ete coupe


Avec plusieurs composants

Imagine :

function Header(){
    console.log("Header mis à jour");
}


function Counter(){
    console.log("Counter mis à jour");
}


function Footer(){
    console.log("Footer mis à jour");
}

On fait :

listeners.push(Header);
listeners.push(Counter);
listeners.push(Footer);

La liste devient :

[
 Header,
 Counter,
 Footer
]

Quand le Store change :

listeners.forEach(listener => {
    listener();
});

JavaScript fait :

Tour 1 :

listener = Header

donc :

Header();

Tour 2 :

listener = Counter

donc :

Counter();

Tour 3 :

listener = Footer

donc :

Footer();


Maintenant le lien avec React

Quand tu fais :

listeners.forEach(listener=>{
    listener()
})

Tous les composants dans la liste seront prevenus quand le store va change or nous on ne veut pas cela.

On veut que ce soit uniquement les composants qui utilisent la donnee modifies qui soient prevenus.

Notre Store


store = {
    counter: 0,
    user: {
        nom: "Landry"
    }
}

Nous avons deux composants.

Composant User

Il utilise :

    const user = useSelector(state => state.user);

Il dit :

"Moi je m'intéresse uniquement à state.user."

En réalité, React-Redux garde des informations du genre :

Composant Counter

↓

surveille

↓

state.counter

et

Composant User

↓

surveille

↓

state.user


Maintenant le Store change

Avant :

{
    counter:0,
    user:{
        nom:"Landry"
    }
}

Après :

{
    counter:1,
    user:{
        nom:"Landry"
    }
}

Redux dit :

    Le store a change.

Il appelle les abonnes au store. Mais chaque abonne ne fait pas automatiquement un rerendu

Chaque abonné commence par vérifier :

"Est-ce que la donnée qui m'intéresse a changé ?"


Pour Counter

Avant :

counter

↓

0

Après :

counter

↓

1

React-Redux compare :

0 === 1

↓

false

Donc :

"Oui, la donnée a changé."

Il demande à React :

"Rerends le composant Counter."



User

Il exécute :

state => state.user

Avant :

{
    nom: "Landry"
}

Après :

{
    nom: "Landry"
}

Si le reducer n'a pas créé un nouvel objet user, c'est la même référence.

Donc :

ancienUser === nouveauUser

↓

true

Il conclut :

"La donnée que j'utilise n'a pas changé."

Donc React ne rerend pas User.








NB: useSelector ===> permet de selectioner une donnee que tu as besoin dans le store.

Donc useSelector va dans la memoire et selectionne la donnee donc tu as besoin

Exemple :

1. Redux Store = { user: {...}, documents: [...], theme: "dark" } // Memoire centrale
                        ↑
2. useSelector( state => state.documents )  ← Tu sélectionnes ce que tu veux
                        ↓
3. Ton Composant reçoit juste `documents` et travaille avec.

En fait c'est Redux qui appele la fonction dans useSelector et donne la valeur du store actuel
donc store = state

state = {
    counter: 0,
    user: {
        nom: "Landry"
    }
}


Regardons cette ligne


state => state.counter

C'est simplement une fonction.

Elle est équivalente à :

function selection(state) {
    return state.counter;
}


Pour l'instant, state n'a aucune valeur.

C'est juste un paramètre.

Comme ici :

function addition(x) {
    return x + 1;
}

Le x n'a pas de valeur tant que personne n'appelle la fonction.

Qui appelle cette fonction ?

Ce n'est pas toi.

Tu écris seulement :

useSelector(state => state.counter);

Ensuite, React-Redux fait quelque chose qui ressemble à ceci (ce n'est pas le vrai code, mais c'est très proche du principe) :

function useSelector(selection) {

    return selection(store);

}




Store changé

↓

Redux prévient tous les abonnés

↓

Chaque useSelector relit la donnée qu'il surveille

↓

Chaque useSelector compare :

ancienne valeur === nouvelle valeur

↓

Si différent

↓

React rerend ce composant




*/