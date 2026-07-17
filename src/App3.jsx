import React from 'react'
import { useState, useEffect } from 'react';
import Header from './Composant3/Header/Header';
import Home from './Routes2/Home/Home';
import Projets from './Routes2/Projects/Projets';
import Service from './Routes2/Services/Service';
import Experience from './Routes2/Experience/Experience';
import Contact from './Routes2/Contact/Contact';
import Footer from './Composant3/Footer/Footer';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const App3 = () => {

  // Theme dans la memoire de React

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("dark-mode") || "dark";
});
 

 // On stocke le theme dans la memoire de React

 useEffect(()=>{
    localStorage.setItem("dark-mode",theme);
 },[theme]);

// les classes en fonction du Theme;

const darkClass = theme==="dark" ? "dark" : "light"

  const location = useLocation(); 

  return (
    <>
        <div data-theme={darkClass}>
          <Header theme={theme} setTheme={setTheme} />

            <AnimatePresence mode="sync">
              <Routes location={location} key={location.pathname}>
                <Route path='/' element={<Home/>}></Route>
                <Route path='/projets' element={<Projets/>}></Route>
                <Route path='/experience' element={<Experience/>}></Route>
                <Route path='/service' element={<Service/>}></Route>
                <Route path='/contact' element={<Contact/>}></Route>
              </Routes>
            </AnimatePresence>

          <Footer/>
        </div>
    </>
  )
}

export default App3;

/* Location contient la page actuelle

par exemple :

si tu es sur : http://localhost:5173/

alors location.pathname = "/" = la page d'accueil

donc location permet a framer motion de savoir que l'utilisateur quitte cette page pour aller sur une 
autre page

sans cela l'animation de sortie n'a pas le temps de s'executer a savoir (exit qui est l'animation de sortie)

donc grace a cela FramerMotion sait que on change de page et permet donc a AnimatePresence de lancer la page





L'objet date + condition

L'objet date permet de cree, manipuler et recuperer les informations sur les dates et les heures.

Creer un objet Date

Date actuelle

const date = new Date();
console.log(date);

A partir d'une Date precise

const date = new Date ("2026-07-07");


Les methodes de l'objet Date

1. getFullYear()

Qui renvoie l'annee

const date = new Date();

console.log(date.getFullYear()); //2026

2. getMonth()

qui renvoie le mois (0 a 11)

console.log (date.getMonth()); // 6 --> juillet

3. getDate()

qui renvoie le jour du mois (1 a 31)

console.log (date.getDate()); // 2


4. getDay()

qui renvoie le jour de la semaine

console.log (date.getDay()); // 0----> Dimanche


0 ----> Dimanche
1 ----> Lundi
2 ----> Mardi
...

7 ----> Dimanche

5. getHours()

qui renvoie l'heure

console.log (date.getHours()) ---> renvoie l'heure


pour modifier tu remplace get par set et tu mets les valeurs dans les parentheses de la methode


Condition + objet Date

1. getDate() le jour actuel

const date = new Date();

if (date.getDate() === 7) {
  console.log("Nous sommes le 7");
}

2. Verifier le mois (les mois vont de 0 a 11)

if (date.getMonth() === 6) {
  console.log("Nous sommesen juillet");
}

3. comparer deux dates

const debut = new Date ("2026-07-01");
const aujourdHui = new Date();

if (aujourdHui > debut) {
  console.log("La date est passee")
}

4. Verifier l'heure

const date = new Date();

if (date.getHours()>=18) {
  console.log("bonsoir");
} else {
  console.log("bonjour");
}







const [theme, setTheme] = useState(() => {
    return localStorage.getItem("dark-mode") || "dark";
});

Déroulement :

React crée theme.
Il lit immédiatement le localStorage.
S'il trouve "light", alors :
theme = "light"
S'il ne trouve rien (null), alors :
theme = "dark"

Dans ce cas, tu n'as même plus besoin du premier useEffect.

Il ne reste que celui qui sauvegarde :

useEffect(() => {
    localStorage.setItem("dark-mode", theme);
}, [theme]);
Pourquoi cette solution est meilleure ?

Avec ton code actuel :

useState("dark")
        ↓
Premier affichage
        ↓
useEffect
        ↓
Lecture du localStorage
        ↓
setTheme(...)
        ↓
Deuxième affichage

Il y a donc deux affichages.

Avec l'initialisation paresseuse (useState(() => ...)) :

Lecture du localStorage
        ↓
Création de theme
        ↓
Premier affichage

Il n'y a qu'un seul affichage.

C'est plus rapide et cela évite le "flash" où tu vois un thème puis un autre.

Ce que je te conseille

Comme tu es en train d'apprendre React, je te conseille de garder ton premier useEffect pendant encore un moment. Il est très pédagogique, car il te permet de comprendre :

quand useEffect s'exécute ;
comment il peut modifier un état ;
pourquoi une mise à jour d'état provoque un nouveau rendu.

Une fois que tu maîtriseras bien ces notions, tu pourras remplacer cette logique par l'initialisation dans useState, qui est la méthode la plus utilisée pour ce cas d'utilisation.

C'est une excellente progression : tu cherches à comprendre l'ordre d'exécution de React, et c'est exactement ce qui permet de devenir à l'aise avec les hooks.
*/

 