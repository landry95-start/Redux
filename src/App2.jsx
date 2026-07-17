import React from 'react'
import React from "react";
import { createStore } from "redux";
import { Provider, useSelector, useDispatch } from "react-redux";



/* ici initialeState represente la valeur avec laquelle reducer va travailler donc la valeur qui va servir a cree le store
Donc la memoire globale va contenir cette donnee et tous les composants auront acces*/

const intialState = {
    counter : 0
}


/*la fonction reducer va contenir l'etat actuel de la memoire et l'action de l'utilisateur puis va appliquer les regles
en fonction de l'action declenche et retourne le nouvel objet*/

function reducer (state=intialState, action) {
    switch(action.type) { // il s'agit des regles de mofications en fonction de l'action
        case AJOUTER_DOCUMENT : // Action pour ajouter le doxument

            return {
                ...state,
                counter : state.counter + 1 
            } /* Ici reduce construit un nouvel objet a partir de l'acien car React Redux a besoin de comparer l'adresse memoire
            de l'ancien objet et du nouvel objet et si les adresse memoire sont differents il considere que le state a change et
            conserve le nouvel objet*/
        
        case SUPPRIMER_DOCUMENT : // Action pour supprimer
            
            return {
                ...state,
                counter: state.counter - 1
            } // Idem que celui du haut

        default : 

        return state // en cas de inaction l'objet reste le meme et l'ecran ne change pas
    }
}

const store = createStore(reducer) /*A ce niveau createStore cree le store donc elle appelle reducer une premiere fois
pour lire la valeur avec laquelle il travaille puis stocke cette valeur dans la memeoire centrale comme les composant auront access

Donc ici la memoire est un peu comme ca :

store = {
    counter : 0
}

*/

function Compteur () { // c'est ce composant qui travaille avec counter du store
    const score = useSelector(state => state.counter);
    /*
    Il se passe ici que grace a la fonction de selection, Compteur choisit la valeur avec laquelle il veu travail
    dans la memoire car la memoire pouvais avoir plusieurs valeur

    En interne Redux fait quelque chose comme :

    state = getState() donc recupere la valeur du state actuel donc

    state = {
        counter : 0;
    }

    donc score = 0;
    */

    const dispatch = useDispatch(); // qui permet l'envoie de l'action

    return (
        <>
            <h4>Plateforme d'orientation financiere</h4>
            <p>Dossier envoyer : {score}</p>
            <div>
                <button onClick={()=>{
                    dispatch({
                        type : AJOUTER_DOCUMENT
                    })
                }}>Envoyer un dossier</button>
                <button onClick={()=>{
                    dispatch({
                        type : SUPPRIMER_DOCUMENT
                    })
                }}>Annuler un dossier</button>
            </div>
        </>
    )
}



const App2 = () => {
  return (
    <Provider value={store}> //Ici tous les composant ont acces a la memoire donc a tous les donnees
        <Compteur />
    </Provider>
  )
}

export default App2