# ValorantCM : guide d'utilisation

[Page principale](../README.md) · Français

ValorantCM conserve tes paramètres VALORANT sous forme de configs. Tu enregistres les paramètres d'un compte une seule fois, puis tu les appliques plus tard au même compte, tu les transfères sur tes autres comptes ou tu les partages avec des amis sous forme de code ou de fichier.

## Sommaire

- [Télécharger](#télécharger)
- [Avant de commencer](#avant-de-commencer)
- [Enregistrer tes paramètres](#enregistrer-tes-paramètres)
- [Consulter et modifier une config](#consulter-et-modifier-une-config)
- [Appliquer une config](#appliquer-une-config)
- [Plusieurs comptes](#plusieurs-comptes)
- [Partager et importer](#partager-et-importer)
- [Sauvegardes](#sauvegardes)
- [Paramètres de l'appli](#paramètres-de-lappli)
- [Ce que contient une config](#ce-que-contient-une-config)
- [Sécurité](#sécurité)
- [Problèmes courants](#problèmes-courants)
- [Avertissement](#avertissement)

## Télécharger

1. Ouvre la [dernière version](https://github.com/ItzRxg3/ValorantCM/releases/latest) et télécharge `ValorantCM.exe`.
2. Lance-le. Il n'y a pas d'installateur : l'appli tient dans un seul fichier, que tu peux ranger dans le dossier de ton choix.

Elle fonctionne sous Windows 10 et 11 (64 bits). Elle a besoin du WebView2 Runtime, déjà présent dans Windows 11 et dans un Windows 10 à jour.

Pour t'assurer que le fichier est bien le fichier officiel, compare son hash SHA-256 avec celui des notes de version et de `SHA256SUMS.txt` :

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

L'appli peut aussi faire cette vérification elle-même : **À propos** → **Vérifier avec la publication GitHub**.

## Avant de commencer

- Le **Riot Client** doit être lancé et connecté. La carte en haut de la barre latérale indique le compte connecté et si le Riot Client est relié.
- **VALORANT** doit être fermé pendant la modification des paramètres : le jeu réécrit ses propres paramètres en quittant. Le Riot Client peut rester ouvert.
- Un compte apparaît dans l'appli une fois qu'il a lancé VALORANT au moins une fois sur ce PC.

## Enregistrer tes paramètres

![Enregistrer les paramètres dans une config](screenshots/fr/save.webp)

1. Ouvre **Configs** et clique sur **Enregistrer les paramètres actuels**.
2. Donne un nom à la config, ou laisse le champ vide pour qu'elle porte le nom du compte et la date.
3. Sous **Ce qu'il faut enregistrer**, décoche les catégories que tu ne veux pas dans la config.
4. Clique sur **Enregistrer la config**.

Tu peux aussi enregistrer les paramètres de n'importe quel autre compte de ce PC : **Comptes** → **Enregistrer comme config**. Pour le compte connecté, l'instantané vient du cloud de Riot ; pour les autres, de la copie de leurs paramètres sur ce PC (telle qu'elle était à leur dernière session ici).

## Consulter et modifier une config

![Une config sur l'onglet Réticule](screenshots/fr/config.webp)

Une config s'ouvre dans les mêmes onglets que les paramètres du jeu : **Général**, **Commandes**, **Réticule**, **Vidéo** et **Audio**, avec des valeurs lisibles plutôt que des nombres bruts. Une valeur qui diffère de celle par défaut du jeu est accompagnée d'une icône de réinitialisation : **Revenir à la valeur par défaut du jeu**.

- Les pastilles sous **Dans cette config :** indiquent les catégories que la config contient. Décoche-en une pour laisser ces paramètres tels quels quand la config est appliquée.
- Modifie une valeur et la config passe en mode édition. Clique en bas sur **Enregistrer**, **Enregistrer une copie** ou **Annuler**.
- **Réticule** : chaque profil de réticule avec un aperçu en direct. **Dupliquer** copie un profil, **Supprimer le profil** le retire, **Définir comme réticule sélectionné** choisit celui que le jeu affiche. **Utiliser les options avancées** ouvre les réticules de visée et de sniper, comme dans le jeu.

![L'onglet Commandes](screenshots/fr/controls.webp)

- **Commandes** : sensibilité et toutes les touches, y compris celles propres à chaque agent. Clique sur une touche et appuie sur la nouvelle (un bouton de souris ou un cran de molette fonctionne aussi). Un clic droit sur une touche la désassigne, et Échap annule.

## Appliquer une config

![La fenêtre d'application](screenshots/fr/apply.webp)

1. Ouvre la config et clique sur **Appliquer**.
2. La fenêtre liste les catégories avec le nombre de valeurs que chacune modifierait. **déjà identique** signifie qu'il n'y a rien à changer.
3. Clique sur le nombre à côté d'une catégorie pour voir chaque valeur sous la forme « maintenant → après », et décoche celles que tu veux garder telles quelles.
4. Les réticules peuvent soit **Remplacer mes réticules**, soit être ajoutés aux tiens (**Ajouter aux miens**, puis coche les profils à ajouter).
5. Clique sur **Appliquer**.

Tes paramètres actuels sont d'abord sauvegardés. Si le résultat ne te plaît pas, clique sur **Annuler** dans le message qui s'affiche, ou restaure la sauvegarde dans l'onglet **Sauvegardes**. Tu verras les changements au prochain lancement de VALORANT.

Bon à savoir :

- **Affichage** (résolution et mode fenêtre) dépend de l'écran ; il est donc décoché au départ quand la config vient d'un autre compte.
- **Graphismes** et **Affichage** sont stockés sur ce PC, pas dans le cloud de Riot. Si ce PC n'a pas encore de fichiers pour le compte, lance VALORANT une fois avec lui.
- Les **Mots masqués** sont personnels. Ils sont listés sous **Interface et jeu** et ne sont transférés que si tu les coches.

## Plusieurs comptes

![Comptes sur ce PC](screenshots/fr/accounts.webp)

**Comptes** liste chaque compte qui a joué à VALORANT sur ce PC, avec son réticule et sa sensibilité.

Riot ne permet de modifier les paramètres cloud que du compte connecté au Riot Client. Pour mettre une config sur plusieurs comptes d'un coup, ouvre-la et clique sur **Sur des comptes…**, choisis les comptes et ce qu'il faut transférer, puis clique sur **Synchroniser** :

- le compte connecté reçoit tout immédiatement ;
- les autres comptes reçoivent tout de suite les graphismes et l'affichage, et le reste attend dans une file. Quand tu te connectes à un tel compte dans le Riot Client, l'appli (elle doit être lancée) applique la config toute seule.

Une nouvelle synchronisation pour un compte remplace celle qui l'attend. Une synchronisation en attente peut être annulée sur la page **Comptes**.

L'icône de corbeille à côté d'un compte le retire de ce PC : l'appli sauvegarde ses fichiers de paramètres et supprime son dossier de paramètres VALORANT. Les paramètres stockés chez Riot (réticule, touches, sensibilité et la plupart des paramètres du jeu) ne changent pas.

## Partager et importer

**Partager**, sur la page d'une config, crée une copie pour d'autres personnes :

- choisis les catégories à inclure ;
- **Copier le code** place un code `VCM1-…` dans le presse-papiers, **Enregistrer le fichier…** enregistre un fichier `.vcm`.

Les données personnelles n'y figurent jamais : périphériques audio, accords acceptés, identifiants de moniteur et ton Riot ID. Les mots masqués n'y figurent que si tu les coches.

Pour ajouter la config de quelqu'un d'autre, clique sur **Importer** sur la page **Configs** et colle le code, ou choisis le fichier `.vcm` (tu peux aussi le glisser dans la fenêtre). Une config importée va dans ta bibliothèque et rien ne change tant que tu ne l'appliques pas. L'appli n'en garde que les paramètres connus, chacun dans sa propre catégorie.

## Sauvegardes

L'appli fait une sauvegarde avant chaque application, synchronisation et restauration, et garde les 50 dernières pour chaque compte. Une sauvegarde contient les paramètres cloud du compte et ses fichiers de graphismes.

**Restaurer** remet les paramètres du compte dans l'état de la sauvegarde. Il faut pour cela que ce compte soit connecté au Riot Client et que VALORANT soit fermé. L'état actuel est d'abord sauvegardé, donc une restauration peut elle aussi être annulée. **Ouvrir le dossier** affiche les fichiers de sauvegarde.

## Paramètres de l'appli

![Paramètres](screenshots/fr/settings.webp)

- **Langue** : 26 langues, ou la langue de Windows.
- **Thème** : huit thèmes, ou **Système** pour suivre le mode clair ou sombre de Windows.
- **Animations** : complètes ou réduites. Le mode réduit s'active tout seul quand « Afficher les animations » est désactivé dans Windows.
- **Ouvrir le dossier des données** : les configs et les sauvegardes sont stockées dans `%APPDATA%\ValorantCM`.

**À propos** affiche la version et le SHA-256 du fichier en cours d'exécution, et le compare à la version publiée sur GitHub.

## Ce que contient une config

| Catégorie | Ce qu'elle couvre | Stockage |
| --- | --- | --- |
| Réticules | tous les profils de réticule et celui qui est sélectionné | cloud de Riot |
| Souris | sensibilité | cloud de Riot |
| Touches | touches, y compris celles propres à chaque agent | cloud de Riot |
| Audio | volume, chat vocal, micro | cloud de Riot |
| Interface et jeu | minicarte, statistiques de performance, autres paramètres | cloud de Riot |
| Graphismes | qualité, limites de FPS, Reflex | ce PC |
| Affichage | résolution et mode fenêtre | ce PC |

Jamais transférés : les périphériques audio, les accords acceptés, le choix du moniteur et ton Riot ID. Quelques options dépendent de ton compte Riot plutôt que des paramètres du jeu (par exemple masquer ton Riot ID) ; elles ne font donc pas partie d'une config non plus.

## Sécurité

- ValorantCM ne touche jamais au processus du jeu ni à Riot Vanguard : pas de handles de processus, pas de lecture de la mémoire, pas d'injection, pas de pilotes, pas d'entrées simulées. Pour savoir si le jeu est lancé, il lit seulement la liste des noms de processus.
- Les paramètres sont lus et écrits comme le fait le jeu : via la connexion locale du Riot Client et le service de paramètres de Riot, ainsi que via les fichiers de configuration du jeu dans `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Rien n'est envoyé nulle part, sauf aux services de Riot.
- Le service de paramètres n'est pas une API publique officielle. Riot peut le modifier à tout moment, et tu utilises l'appli à tes propres risques.

## Problèmes courants

- **« Nécessite le Riot Client lancé et connecté »** : lance le Riot Client et connecte-toi.
- **« Ferme VALORANT pour appliquer »** : quitte le jeu. Le Riot Client peut rester ouvert.
- **« aucun fichier sur ce PC »** à côté de Graphismes ou Affichage : ce compte n'a pas encore joué sur ce PC. Lance VALORANT une fois avec lui.
- **Le compte n'est pas dans la liste** : lance VALORANT une fois avec lui, puis clique sur **Actualiser** sur la page **Comptes**.
- **Quelque chose s'est mal passé après une application** : clique sur **Annuler** ou restaure la sauvegarde depuis l'onglet **Sauvegardes**.

## Avertissement

ValorantCM est un outil gratuit et non officiel, fourni « tel quel », sans aucune garantie. Tu l'utilises à tes propres risques.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
