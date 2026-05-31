import type { Contact } from "./types"
import type {StatutContact, CategorieContact} from "./types"

// import { rechercherParNom } from "./main"


const contacts: Contact[] = [
    {
    id: 0,
    nom: "AnimationTimeline",
    telephone: "675387829",
    email: "contact1@gmail",
    linkedin: "contac1tLinkedIn.com",
    ville: "Younde",
    dateAjout: new Date("2026-01-15"),
    notes:5,
    statut:"actif",
    categorie:'ami'
    },

    {
    id: 2,
    nom: "TechSolutions SARL", // Exemple d'entreprise (Pas de LinkedIn personnel, pas de ville spécifiée)
    telephone: "+33 1 45 67 89 00",
    email: "contact@techsolutions.fr",
    dateAjout: new Date("2026-02-20"),
    notes:8,
    statut:"suspendu",
    categorie:'professionnel'
    },

    {
    id: 3,
    nom: "Marie Martin", // Personne physique (Sans email, mais avec LinkedIn et Ville)
    telephone: "+33 7 89 01 23 45",
    linkedin: "https://linkedin.com/in/mariemartin",
    ville: "Lyon",
    dateAjout: new Date("2026-04-02"),
    notes:"je suis genial",
    statut:'inactif',
    categorie:"autre"
    },

    {
    id: 4,
    nom: "Boulangerie Du Bon Pain", // Exemple d'entreprise locale (Uniquement téléphone et ville)
    telephone: "+33 3 20 55 44 33",
    ville: "Lille",
    dateAjout: new Date("2026-05-12"),
    notes:null,
    statut:"actif",
    categorie:"professionnel"
    }
]



const afficherNotes = (notes:string | number | null):void => {
    if(notes === null)
    {
        console.log('Aucune note')
        return 
    }

    if(typeof notes === 'number')
        console.log(`Note : ${notes}/10`)
    else
        console.log(`commentaire: ${notes.toUpperCase()}`)
}

// console.log(afficherNotes(contacts[0].notes))


const mettreAJourContact = (id:number, modifs:Partial<Contact>): Contact =>  {
    const contact = contacts.find(c => c.id === id)
    if(!contact)
        throw new Error(`conctact ${id} introuvable`)
    const contactModifie: Contact = {
        ...contact,
        ...modifs
    }
    return contactModifie 
}


// const modifie = mettreAJourContact(2, {statut: 'inactif', ville: 'Douala'})
// console.log(modifie)

export const rechercherParNom = (contacts:Contact[], recherche: string):Contact[] => {

    const retrouve: Contact[] = contacts.filter(e =>  e.nom.toLowerCase().includes(recherche.toLowerCase()) )
    return retrouve
}


export const filtrerParStatut = (contacts:Contact[], statut:StatutContact):Contact[] => {

    const retrouve: Contact[] = contacts.filter(e =>  e.statut.toLowerCase().includes(statut.toLowerCase()) )
    return retrouve
}


export const filtrerParCategorie = (contacts: Contact[], cat: CategorieContact): Contact[] => {
    const retrouve: Contact[] = contacts.filter(e =>  e.categorie.toLowerCase().includes(cat.toLowerCase()) )
    return retrouve
}


export const afficherContact = (contact: Contact):void => {
    console.log(`
    id: ${contact.id},
    nom:  ${contact.nom},
    telephone:  ${contact.telephone},
    email:  ${contact.email || "non enregistre"},
    linkedin:  ${contact.linkedin || "non enregistre"},
    ville:  ${contact.ville || "non enregistre"},
    dateAjout:  ${contact.dateAjout},
    notes: ${contact.notes},
    statut: ${contact.statut},
    categorie: ${contact.categorie}
        `)
}


export const compterParStatut = (contacts: Contact[]): Record<StatutContact, number> => {
    const compteur: Record<StatutContact, number> = { actif:0, inactif:0, suspendu:0}
    contacts.forEach(c => compteur[c.statut] ++ )
    return compteur
}




