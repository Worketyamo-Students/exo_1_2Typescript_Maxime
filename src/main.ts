import type { Contact } from "./types"
import type {StatutContact} from "./types"
import { rechercherParNom, filtrerParCategorie, filtrerParStatut, afficherContact, compterParStatut} from  './contacts.ts'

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


console.log(rechercherParNom(contacts,"tech"))
console.log(filtrerParStatut(contacts,"suspendu"))
console.log(filtrerParCategorie(contacts,"autre"))
contacts.forEach(elmt => {
    afficherContact(elmt)
})

compterParStatut(contacts)


