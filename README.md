# 🚦 Code de la Route — Révision Audio

[![Validation](https://github.com/antonioseraphin10-star/code-route-audio/actions/workflows/validation.yml/badge.svg)](https://github.com/antonioseraphin10-star/code-route-audio/actions/workflows/validation.yml)

Application web (PWA) pour réviser le **code de la route** (permis B) avec **lecture vocale** des questions et un **tableau de bord de progression**.

**▶️ Ouvrir l'application : https://antonioseraphin10-star.github.io/code-route-audio/**

(La page GitHub du dépôt montre le code ; l'application elle-même est à l'adresse `github.io` ci-dessus.)

👉 **Installation sur iPhone / iPad / Android** : ouvre l'adresse dans le navigateur, puis « **Ajouter à l'écran d'accueil** ». L'app s'installe comme une vraie application et fonctionne **hors-ligne**.

## Fonctionnalités
- 🔊 Lecture automatique en MP3 avec voix système en secours, rythme naturel et pauses pédagogiques
- 📚 10 thématiques · 67 leçons · **517 questions** avec correction immédiate
- 📖 Fiches de cours lisibles et écoutables
- 🎯 Quiz par leçon, par thème, ou « quiz surprise » de 40 questions
- 🔀 Ordre des réponses mélangé à chaque série : impossible de deviner « A » par habitude
- 📊 Suivi graphique : précision globale et par thème, activité, courbe de progression, points faibles
- 🔁 Rejeu des erreurs · ⬇️ export / ⬆️ import de la progression
- 📱 PWA installable, responsive, contenus hors ligne et audio mis en cache à l’écoute

## Réglages
Roue dentée ⚙️ :

- **voix la plus naturelle** : privilégie une voix française améliorée ou neuronale disponible dans le navigateur ;
- **voix locale uniquement** : exclut les services vocaux distants et conserve un fonctionnement strictement hors ligne ;
- choix manuel de la voix, vitesse de lecture et pauses naturelles ;
- bouton **Tester le son** et lien direct vers le fichier MP3 de test.

## Confidentialité
La progression est stockée **localement** sur l'appareil (`localStorage`) et reste sur l’appareil. Les requêtes des MP3 sont adressées au site GitHub Pages.

Une voix marquée **« service vocal distant »** peut toutefois transmettre le texte au service de synthèse du navigateur ou du système. Pour exclure ce traitement, choisir **« voix française locale uniquement »** dans les réglages.

## Conformité des contenus

Une revue réglementaire ciblée a été réalisée le 20 juillet 2026 et documentée dans [`CONFORMITE-CONTENUS.md`](CONFORMITE-CONTENUS.md). Elle a notamment actualisé les règles relatives aux papiers d'assurance, au feu antibrouillard arrière et aux carrefours à sens giratoire.

Cette revue n'est ni une certification officielle de l'examen ni un avis juridique. La redistribution du corpus déclaré comme provenant de TestPermis.fr reste **bloquée** en l'absence d'une licence ou d'une autorisation écrite vérifiable.

## Pour modifier l'application

Aucune installation : c'est un site statique (HTML, CSS, JavaScript), sans dépendance.

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css` | page et apparence |
| `app.js` | écrans, quiz, progression, réglages |
| `tts.js` | choix de la voix et préparation du texte lu |
| `data.js` | thèmes, leçons et 517 questions |
| `ecf_data.js` | 100 fiches de l'examinateur |
| `visuals.js`, `images.js` | illustrations SVG et leur lien avec les questions |
| `sw.js` | cache hors ligne (PWA) |
| `tools/` | contrôles automatiques |

**Tester en local** (le service worker exige une adresse `http`, pas `file://`) :

```bash
python -m http.server 8080
```

puis ouvrir http://localhost:8080.

**Lancer les contrôles** (Node.js 18 ou plus) :

```bash
npm test
```

Ils vérifient le contenu, la voix, la liste des fichiers hors ligne et le moteur de quiz. GitHub les relance à chaque envoi (badge « Validation » en haut).

**Après toute modification d'un fichier de l'application**, augmenter le numéro de `CACHE` dans `sw.js` (`cdlr-v13` → `cdlr-v14`). Sinon, les téléphones qui ont installé l'app gardent l'ancienne version.

---
Support pédagogique indépendant de révision. Vérifier les règles à jour sur les sources officielles avant publication ou usage professionnel.

## Révisions visuelles et audio

Dans **Les 100 questions de l’examinateur**, choisis une zone ou le filtre **Avec vidéo**. Réponds à voix haute, puis touche **Voir la réponse**. Les repères sont indicatifs et varient selon le véhicule. Les 22 fiches vidéo utilisent huit photos et huit séquences muettes de neuf secondes avec légendes. Les crédits et les licences Wikimedia Commons sont accessibles sous chaque vidéo dans **Photo et licence**. Les versions annotées reprennent la licence du cliché correspondant.

**Lecture auto** active ou coupe la lecture des questions. **Écouter** relance la lecture et **Arrêter** l’interrompt. Répondre coupe la voix. Le mode local exige une voix française installée. Les images et vidéos sont enregistrées au premier chargement. Les MP3 nécessitent une connexion à la première écoute puis sont mis en cache, selon le navigateur et l’espace disponible.

## Voix intégrée · v15

Les 517 questions, les propositions, les 100 fiches et les 67 cours disposent de pistes françaises générées avec Piper et [SIWIS medium](https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/siwis/medium/MODEL_CARD). [Corpus SIWIS](https://datashare.is.ed.ac.uk/handle/10283/2353) sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Les fichiers sont synthétiques. Le modèle et le moteur ne sont pas distribués avec le site.

Le lecteur réutilise un seul élément audio. Il suit les choix mélangés à l’écran avec une piste par lettre et par proposition. Après modification des textes, mettre à jour les enregistrements et les correspondances dans `tracks.js`. Les fichiers de cours sont numérotés à partir de zéro, dans l’ordre des sous-thèmes.
