// 1. Création de l'Enum StatutCommande
enum StatutCommande {
    EnAttente = "EnAttente",
    Expediee = "Expediee",
    Livree = "Livree"
}

// 2. Création de l'interface Commande
interface Commande {
    id: number;
    statut: StatutCommande;
}

// 3. Création de la fonction afficherEtat
function afficherEtat(commande: Commande): void {
    if (commande.statut === StatutCommande.Livree) {
        console.log("Colis reçu !");
    } else {
        console.log("En cours d'acheminement");
    }
}

// Exemple d'utilisation
const maCommande1: Commande = { id: 1, statut: StatutCommande.EnAttente };
const maCommande2: Commande = { id: 2, statut: StatutCommande.Livree };

afficherEtat(maCommande1); // Affiche: En cours d'acheminement
afficherEtat(maCommande2); // Affiche: Colis reçu !
//
// 1. Définition de l'interface Livre
interface Livre {
    titre: string;
    auteur: string;
}

// 2. Création de la classe Bibliotheque
class Bibliotheque {
    // Propriété privée
    private catalogue: Livre[] = [];

    // Méthode publique pour ajouter un livre
    public ajouterLivre(nouveauLivre: Livre): void {
        this.catalogue.push(nouveauLivre);
    }

    // Méthode publique pour obtenir le nombre de livres
    public obtenirNombreLivres(): number {
        return this.catalogue.length;
    }

    // méthode pour afficher tous les livres
    public afficherCatalogue(): void {
        console.log(this.catalogue);
    }
}

// 3. Test de la classe
const maBibliotheque = new Bibliotheque();

// Ajout de deux livres
maBibliotheque.ajouterLivre({ titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry" });
maBibliotheque.ajouterLivre({ titre: "1984", auteur: "George Orwell" });

// Vérification du nombre de livres
console.log("Nombre de livres :", maBibliotheque.obtenirNombreLivres()); // Affiche: 2

// Essai d'accès direct au catalogue (ça va provoquer une erreur dans VS Code)
// console.log(maBibliotheque.catalogue); //  Erreur : 'catalogue' est privé
 
//
// 1. Création de la classe générique Boite<T>
class Boite<T> {
    private contenu: T;

    constructor(valeur: T) {
        this.contenu = valeur;
    }

    // Méthode pour regarder le contenu
    public regarder(): T {
        return this.contenu;
    }
}

// 2. Utilisation de la classe générique

// Boîte contenant un string
const boiteAString = new Boite<string>("Bonjour");
const texte = boiteAString.regarder(); // TypeScript sait que 'texte' est un string
console.log("Contenu de la boiteAString :", texte);

// Boîte contenant un nombre
const boiteANumber = new Boite<number>(42);
const nombre = boiteANumber.regarder(); // TypeScript sait que 'nombre' est un number
console.log("Contenu de la boiteANumber :", nombre);

// TypeScript va empêcher toute erreur de type
// boiteANumber.regarder().toUpperCase(); //  Erreur : 'number' n'a pas de méthode toUpperCase

// 1. Interface Livre
interface Livre {
    titre: string;
    auteur: string;
}

// 2. Fonction pour mettre à jour un livre
function mettreAJourLivre(livreOriginal: Livre, modifications: Partial<Livre>): Livre {
    // Fusion des propriétés avec l'opérateur spread
    return { ...livreOriginal, ...modifications };
}

// 3. Test de la fonction
const livre1: Livre = { titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry" };

// Mise à jour seulement du titre
const livreMisAJour = mettreAJourLivre(livre1, { titre: "Le Petit Prince - Édition spéciale" });

console.log(livreMisAJour);
// Affiche : { titre: 'Le Petit Prince - Édition spéciale', auteur: 'Antoine de Saint-Exupéry' }

// Mise à jour de l'auteur uniquement
const livreMisAJour2 = mettreAJourLivre(livre1, { auteur: "A. de Saint-Exupéry" });
console.log(livreMisAJour2);
// Affiche : { titre: 'Le Petit Prince', auteur: 'A. de Saint-Exupéry' }
