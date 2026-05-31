// src/erreurs.ts — NE PAS CORRIGER, juste lire les erreurs




interface Produit {
nom: string
prix: number
categorie: string
}

const p1: Produit = { nom: 'Chaise', prix: 15000, categorie: 'meuble' } //

const p2: Produit = { nom: 'Table', prix: 5000, categorie: 'meuble' }

function calculerTTC(prix: number): number {
return prix * 1.2
}
calculerTTC(5000)

const produits: Produit[] = [p1]
console.log(produits[0]?.categorie) 

