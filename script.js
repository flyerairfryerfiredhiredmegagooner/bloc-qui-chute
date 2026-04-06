// Récupération des éléments HTML pour pouvoir les manipuler
let joueur = document.getElementById("joueur");
let ennemi = document.getElementById("ennemi");
let scoreHTML = document.getElementById("score");
let bouton_droite = document.getElementById("droite");
let bouton_gauche = document.getElementById("gauche");

// Variables d'état du jeu
let positionJoueur = 175;  // Position X du carré bleu
let ennemiX = 175;        // Position X actuelle de l'ennemi
let ennemiY = 0;          // Position Y (hauteur) de l'ennemi
let score = 0;            // Compteur de points

// Fonction pour déplacer le joueur vers la droite
function deplacerDroite() {
    if (positionJoueur < 360) { // Limite pour ne pas sortir du cadre (400px - 40px de largeur)
        positionJoueur += 20;
        joueur.style.left = positionJoueur + "px";
    }
}

// Fonction pour déplacer le joueur vers la gauche
function deplacerGauche() {
    if (positionJoueur > 0) { // Empêche de sortir à gauche
        positionJoueur -= 20;
        joueur.style.left = positionJoueur + "px";
    }
}

// Gestion des touches du clavier (flèches directionnelles)
function deplacerJoueurClavier(event) {
    if (event.key === "ArrowRight") {
        deplacerDroite();
    } else if (event.key === "ArrowLeft") {
        deplacerGauche();
    }
}

// Boucle principale de l'ennemi : gère la descente et les collisions
function descendreEnnemi() {
    ennemiY += 5; // Vitesse de chute
    ennemi.style.top = ennemiY + "px";
    
    // Si l'ennemi atteint le bas (380px car sa hauteur est de 20px)
    if (ennemiY >= 380) { 
        // Calcul de la distance horizontale entre le joueur et l'ennemi
        let distance = Math.abs(ennemiX - positionJoueur);
        
        // Si la distance est faible, c'est une collision (réussie)
        if (distance < 40) { 
            score += 1;
        } else {
            score -= 1; // Pénalité si on rate
        }
        
        // Mise à jour de l'affichage du score
        scoreHTML.innerHTML = score;
        
        // Réinitialisation de l'ennemi en haut à une position aléatoire
        ennemiY = 0;
        ennemiX = Math.floor(Math.random() * 361); // Entre 0 et 360
        ennemi.style.left = ennemiX + "px";
    }
}

// Écouteurs d'événements pour les contrôles
document.onkeydown = deplacerJoueurClavier; // Clavier
bouton_droite.onclick = deplacerDroite;     // Bouton HTML Droite
bouton_gauche.onclick = deplacerGauche;     // Bouton HTML Gauche

// Lancement de la boucle de jeu : l'ennemi descend toutes les 30 millisecondes
setInterval(descendreEnnemi, 30);