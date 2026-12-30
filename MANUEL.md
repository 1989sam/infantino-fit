# Manuel d'utilisation — Infantino-Fit

Application de suivi musculation hors ligne : programmes, séances avec minuteur, historique, progression.
Disponible sur **Android** (APK) et **iPhone / navigateur** (web app).

---

## Programme 2027

Depuis la version 1.2, l'app contient le programme 2027 (haut / bas du corps, 4 séances : lundi, jeudi, samedi, dimanche, plus un mercredi cardio facultatif). Détail : [PROGRAMME-2027.md](https://github.com/1989sam/infantino-fit/blob/main/PROGRAMME-2027.md). À la mise à jour, il est ajouté et mis dans la rotation ; les anciens programmes et tout l'historique sont conservés.

---

## 1. Installation

### Android
1. Télécharge `Infantino-Fit-1.3.apk` (dossier `release/` du dépôt [infantino-fit](https://github.com/1989sam/infantino-fit)).
2. Ouvre le fichier et autorise l'installation depuis une source inconnue si Android le demande.
3. Au premier lancement, **accepte les notifications** : elles servent à l'alerte de fin de repos quand le téléphone est verrouillé.

### iPhone
1. Ouvre **https://1989sam.github.io/infantino-fit-web/** dans **Safari** (pas Chrome).
2. Touche **Partager** (carré avec flèche ↑) → **Sur l'écran d'accueil**.
3. Lance l'app depuis son icône, puis **Réglages → Télécharger toutes les photos** (une seule fois, en Wi-Fi).

---

## 2. Les 5 onglets

| Onglet | Rôle |
|---|---|
| 🏠 **Accueil** | Séance du jour proposée, semaine en cours, statistiques, démarrage rapide |
| 📋 **Programmes** | Tes modèles de séance (programme 2027 et ceux que tu crées) |
| 📅 **Historique** | Calendrier des séances faites et prévues, détail de chaque séance |
| 📈 **Progrès** | Poids de corps, mensurations, courbes par exercice, volume |
| ⚙️ **Réglages** | Planning, minuteur, sauvegarde et export |

---

## 3. Faire une séance

1. **Accueil → ▶ Démarrer** (la séance du jour) ou **Programmes → ▶ Démarrer** sur le programme voulu.
2. Pour chaque série :
   - la colonne **Précédent** montre ce que tu as fait la dernière fois ;
   - les cases grises affichent l'objectif (poids, reps) : tu peux les laisser telles quelles ou taper tes vraies valeurs ;
   - touche **✓** : la série est validée et le **minuteur de repos** démarre.
3. Minuteur : **−15 / +15** secondes, **Passer** pour l'arrêter. Bip (et vibration sur Android) à la fin.
4. Cardio et gainage : le bouton **▶** de la série lance un compte à rebours d'effort, la série se valide toute seule à la fin.
5. Touche le **numéro de la série** pour la changer en *Échauffement*, *Dégressive*, *Échec*, ou la supprimer.
6. **+ Série** ajoute une série, **+ Ajouter des exercices** ajoute un exercice en cours de séance.
7. Le bouton **⋯** d'un exercice permet de le **remplacer** (machine occupée), changer le repos, le monter/descendre ou le retirer.
8. **Terminer** : résumé (durée, séries, kilos soulevés, records 🏆).
   L'app propose de **mettre à jour le programme** avec les poids de la séance pour la prochaine fois.

> Tu peux quitter l'écran de séance : une barre rouge « Séance en cours » permet d'y revenir. Si l'app est fermée, la séance est conservée.

---

## 4. Programmes et exercices

- **Modifier un programme** : Programmes → ✏️ Modifier. Nom, couleur, notes, puis pour chaque exercice : poids, reps (ex. `8-10`), durée, nombre de séries.
- **Ajouter des exercices** : bouton **+ Ajouter des exercices** → coche-en plusieurs → **Ajouter**.
- **Bibliothèque** : 873 exercices avec photos (position de départ / d'arrivée en alternance).
  Recherche en français ou en anglais, filtres par muscle et par matériel. **ⓘ** ouvre la fiche (photos, muscles, exécution, records, courbe).
- **Créer ton propre exercice** : Bibliothèque → **+ Créer** → nom, muscle, matériel, type de saisie, et **photo de la machine**.
- **Types de saisie** :
  - *Poids + reps* (classique)
  - *Reps* (poids du corps)
  - *Assisté* (kg d'assistance, ex. dips machine)
  - *Durée* (gainage)
  - *Cardio* (minutes + km)
- **Nouveau programme** : Programmes → **+ Nouveau**. Menu **⋯** d'un programme : dupliquer, supprimer, ajouter/retirer de la rotation.

---

## 5. Planning et rotation

Réglages → **Planning** :
- choisis tes **jours d'entraînement** (ex. lun → ven) et ton **objectif** de séances par semaine ;
- règle l'**ordre de rotation** des programmes (↑ ↓). Après Lundi (haut A), l'app propose Jeudi (bas A), puis Samedi (haut B), puis Dimanche (bas B).

Le **calendrier** (Historique) affiche les séances faites (en couleur) et prévues (en pointillés).
Touche un jour pour voir la séance, ou **+ Ajouter** une séance oubliée.

---

## 6. Progrès

- **Poids de corps & mensurations** : **+ Mesure** (poids, % de graisse, tour de taille, poitrine, bras, cuisse, hanches, mollet). Choisis la mesure à afficher en graphique.
- **Progression par exercice** : charge max, 1RM estimé, volume, reps max.
- **Séances et volume par semaine** sur 12 semaines, **séries par muscle** sur 30 jours.

---

## 7. Où sont stockées les données ?

**Uniquement sur ton téléphone.** Rien n'est envoyé sur Internet ni sur GitHub.

| Quoi | Où |
|---|---|
| Base des 873 exercices + photos | Dans l'app (APK sur Android ; téléchargée puis gardée en cache sur iPhone) |
| Tes séances, programmes, exercices perso (avec photos), mensurations, réglages | Mémoire interne de l'app sur le téléphone |

⚠️ Si tu **désinstalles l'app** (ou, sur iPhone, supprimes l'icône / effaces les données de Safari), **tout est perdu**.
➡️ Fais régulièrement une **sauvegarde**.

---

## 8. Sauvegarde, export, changement de téléphone

Réglages → **Sauvegarde & export** :
- **💾 Sauvegarde complète (.json)** : tout ton contenu. Garde-la dans Fichiers, Google Drive, mail…
- **📂 Restaurer une sauvegarde** : remplace les données actuelles par celles du fichier.
- **📊 Exporter l'historique (CSV)** : toutes les séries (date, exercice, poids, reps, 1RM…), s'ouvre dans Excel.
- **📏 Exporter les mensurations (CSV)**.

**Passer d'Android à iPhone (ou l'inverse)** : sauvegarde .json sur l'ancien → envoie-toi le fichier → Restaurer sur le nouveau.

---

## 9. Différences iPhone / Android

| | Android | iPhone |
|---|---|---|
| Vibration | ✔ | ✘ (bloquée par Safari) |
| Alerte de fin de repos écran verrouillé | ✔ (notification + son) | ✘ — le bip sonne tant que l'app est ouverte |
| Écran allumé pendant la séance | ✔ | ✔ |
| Mises à jour | automatiques depuis GitHub (confirmation d'installation) | automatiques à l'ouverture (avec réseau) |

Sur iPhone, **désactive le mode silencieux** pour entendre le bip de fin de repos.

---

## 10. Problèmes fréquents

- **Pas de son en fin de repos (iPhone)** : mode silencieux activé, ou volume des médias à zéro.
- **Pas d'alerte écran verrouillé (Android)** : autorise les notifications d'Infantino-Fit dans les paramètres Android.
- **Photos manquantes hors ligne (iPhone)** : Réglages → Télécharger toutes les photos, en Wi-Fi.
- **Mise à jour Android refusée** (« application non installée ») : l'APK n'est pas signé avec la même clé → sauvegarde .json, désinstalle, réinstalle, restaure.

---

## 11. Mises à jour

### Android : automatiques depuis GitHub
- Au démarrage (au plus toutes les 6 heures), l'app consulte le fichier `version.json` du dépôt public [infantino-fit](https://github.com/1989sam/infantino-fit).
- Si une version plus récente existe, une bannière **Mise à jour disponible** apparaît sur l'Accueil et dans **Réglages > Mises à jour**.
- Touche **Télécharger et installer** : l'APK est téléchargé depuis GitHub puis Android demande de confirmer l'installation.
  La première fois, Android demande d'autoriser Infantino-Fit à **installer des applications inconnues** : accepte.
- Tes données sont conservées (même clé de signature). Termine ta séance en cours avant de mettre à jour.
- **Réglages > Mises à jour > Vérifier maintenant** force une vérification ; l'interrupteur **Vérifier automatiquement** la désactive.
- La version 1.0 n'a pas encore ce système : installe la 1.1 une fois à la main, les suivantes arriveront toutes seules.

### iPhone / web : automatiques
La web app se met à jour toute seule depuis GitHub à chaque ouverture avec Internet. Un message « Infantino-Fit a été mis à jour » s'affiche après une mise à jour.

### Publier une nouvelle version (développeur)
1. Augmenter `versionCode` / `versionName` dans `AndroidManifest.xml`.
2. Compiler avec la même clé (`KS_PASS=... ./build.sh`), copier l'APK dans `release/`.
3. Mettre à jour `version.json` (versionCode, versionName, apk, notes) puis pousser sur `main`.

---

Photos et descriptions d'exercices : Free Exercise DB (domaine public). — Infantino-Fit, Samuel Infantino.
