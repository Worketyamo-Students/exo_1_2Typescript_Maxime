import { calculerMoyenne } from "./etudiants" 

interface Etudiant {
    prenom: string
    nom: string
    age: number
    filiere: string
    notes: number[]
}

interface ResultatPromotion{
    totalEtudiant:number
    moyenneGenerale:null
    meilleurEtudiant:Etudiant
}


const etudiant1: Etudiant = {
    prenom: "Loic",
    nom: "Amstrong",
    age: 23,
    filiere: "Info",
    notes: [10,12.04] 
}
const etudiant2: Etudiant = { 
    prenom: "Franck",
    nom: "Du bois",
    age: 20,
    filiere: "PHY",
    notes: [15,11.04] 
}
const etudiant3: Etudiant = { 
    prenom: "MIguel",
    nom: "Le roi",
    age: 17,
    filiere: "Info",
    notes: [17,8,11] 
}




const TrouverMeilleur = (etudiants:Etudiant[]):Etudiant => {
    return etudiants.reduce((meilleur, courant) => {
        const moyMeilleur = calculerMoyenne(meilleur.notes)
        const moyCourant = calculerMoyenne(courant.notes)
        return moyCourant > moyMeilleur ? courant : meilleur
    })
}


const analyserPromotion = (etudiants: Etudiant[])