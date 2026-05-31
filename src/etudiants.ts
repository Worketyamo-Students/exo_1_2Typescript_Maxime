


const nomEcole:string = 'worketyamo'
const annee:number = 2026
const estOuvert:boolean = true
const maxEtudiants:number = 15


console.log(`${nomEcole} - ${annee} `)


const creerNom = (prenom:string, nom:string): string => 
    `${nom} ${prenom}`

console.log(creerNom("maxime" , "sonke"))


export const calculerMoyenne = (notes:number[]):number => {
    const som = notes.reduce ( (acc:number, currentValue:number):number => acc + currentValue , 0)
    return som/notes.length
}

let note:number[] = [1, 2, 3]
console.log(calculerMoyenne(note))


const EstMajeur = (age:number):boolean => {
    if (age < 18)
        return false
    return true
}

console.log("l'etudiant est majeur:",EstMajeur(20))

const afficherInfos = (nom:string, age:number, moyenne:number):void => {
    console.log(`Etudiant : ${nom}, ${age} ans, moyenne : ${moyenne}`)
}

console.log(afficherInfos("maxime", 22, 15))


interface Etudiant{
    prenom: string
    nom:string
    age:number
    moyenne:number
}

const etudiant : Etudiant = {
    prenom: "Alice",
    nom: 'Mballa',
    age:22,
    moyenne:15
}

console.log(etudiant.nom)

interface Etudiant2 {
    prenom: string
    nom: string
    age: number
    filiere: string
    notes: number[]
}

const etudiant1: Etudiant2 = {
    prenom: "Loic",
    nom: "Amstrong",
    age: 23,
    filiere: "Info",
    notes: [10,12.04] 
}
const etudiant2: Etudiant2 = { 
    prenom: "Franck",
    nom: "Du bois",
    age: 20,
    filiere: "PHY",
    notes: [15,11.04] 
}
const etudiant3: Etudiant2 = { 
    prenom: "MIguel",
    nom: "Le roi",
    age: 17,
    filiere: "Info",
    notes: [17,8,11] 
}

let promotion: Etudiant2[] = [etudiant1, etudiant2, etudiant3]

 const afficherPromotion = (etudiants:Etudiant2[]):void => {
    etudiants.forEach(e => {
        const nomComplet = creerNom(e.prenom,e.nom)
        const moyenne = calculerMoyenne(e.notes)
        afficherInfos(nomComplet, e.age, moyenne)
    })
 }

afficherPromotion(promotion)


