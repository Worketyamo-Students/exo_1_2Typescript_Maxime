
export type StatutContact = 'actif' | 'inactif' | 'suspendu'
export type CategorieContact = 'famille' | 'professionnel' | 'ami' | 'autre'

export  interface Contact {
readonly id: number
nom: string
telephone: string
email?: string
linkedin?: string
ville?: string
readonly dateAjout: Date
notes:string | null | number
statut:StatutContact
categorie:CategorieContact
}


