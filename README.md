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

Dans **Les 100 questions de l’examinateur**, choisis une zone ou le filtre **Avec photo ou vidéo** (ou **Avec vidéo**). Réponds à voix haute, puis touche **Voir la réponse**. Les repères sont indicatifs et varient selon le véhicule. Les 22 fiches vidéo utilisent huit photos et huit séquences muettes de neuf secondes avec légendes. Les crédits et les licences Wikimedia Commons sont accessibles sous chaque vidéo dans **Photo et licence**. Les versions annotées reprennent la licence du cliché correspondant.

64 autres fiches montrent une **photo réelle** (30 photos, sans vidéo) avec son crédit affiché juste dessous. Toutes viennent de Wikimedia Commons, sous licence libre, réduites à 960 px :

| Fiches | Élément | Fichier | Auteur | Licence | Source |
|---|---|---|---|---|---|
| 2 et 50 | Remplissage du lave-glace | `media/Washer_fluid_filling.jpg` | Hamedog | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Man_pouring_windshield_washer_fluid.jpg) |
| 8 et 70 | Liquide de frein | `media/Brake_fluid_reservoir.jpg` | Frettie | CC BY 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Brake_fluid_reservoir_in_%C5%A0koda_Fabia_I.jpg) |
| 12 et 72 | Liquide de refroidissement | `media/Coolant_expansion_tank.jpg` | StefanNWiki | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Motorraum_VW_Caddy_(2K)_EcoFuel.jpg) |
| 36 | Remplissage de l’huile moteur | `media/Oil_filler_cap.jpg` | Frettie | CC BY 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Cover_of_refill_oil_tank_in_1,2_HTP_engine_in_%C5%A0koda_Fabia_I.jpg) |
| 56 et 96 | Ampoule avant | `media/Headlight_bulb.jpg` | Marek Ślusarczyk (Tupungato) | CC BY 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:045_Replacing_car_headlight_bulb_-_HIR2_type_12V_halogen_lightbulb_for_Toyota_Auris.jpg) |
| 34 | Trappe et bouchon de carburant | `media/Fuel_filler_cap.jpg` | Mariordo | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:2012_Camry_fuel_filler_cap_04_2014_141619.jpg) |
| 61 | Attaches Isofix | `media/Isofix_anchorpoints.jpg` | Tetris L | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Isofix_anchorpoints.jpg) |
| 37 et 87 | Désactivation de l’airbag passager | `media/Passenger_airbag_switch.jpg` | Vauxford | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:2019_Peugeot_Traveller_Business_BlueHDi_2.0_12V_Outlet_%26_Passenger_Airbag_Switch.jpg) |
| 54 et 94 | Triangle de présignalisation | `media/Warning_triangle.jpg` | Roulex 45 | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Triangle_de_pr%C3%A9signalisation.JPG) |
| 7 et 71 | Gilet haute visibilité | `media/Safety_vest.jpg` | Magnus Mertens | CC BY-SA 2.0 DE | [page Commons](https://commons.wikimedia.org/wiki/File:Warnweste_gelb.jpg) |
| 53 | Constat amiable | `media/Constat_amiable.jpg` | Crickxson | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Constat-amiable-d-accident-automobile.png) |
| 17 et 77 | Éthylotest | `media/Breath_alcohol_tube.jpg` | Capaccio | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Blaaspijpje.JPG) |
| 1 et 65 ; 43 et 91 | Hauteur des feux ; brouillard arrière | `media/Headlight_switch.jpg` | Shixart1985 | CC BY 2.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Close-up_on_the_headlight_switch_control_buttons.jpg) |
| 46 et 90 | Troisième feu stop | `media/Third_brake_light.jpg` | Pava | CC BY-SA 3.0 IT | [page Commons](https://commons.wikimedia.org/wiki/File:%22_12_-_ITALY_-_FIAT_Panda_2011_-_third_brake_light_and_rear_window_01.jpg) |
| 14 et 74 | Répétiteur de clignotant | `media/Side_turn_signal.jpg` | Frettie | CC BY 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Turning_lights_on_side_of_%C5%A0koda_Fabia_I.jpg) |
| 33 | Régulateur de vitesse | `media/Cruise_control_stalk.jpg` | Santeri Viinamäki | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Cruise_control_Citroen_Xsara.jpg) |
| 16 | Feu de brouillard arrière | `media/Rear_fog_light.jpg` | Frettie | CC BY 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Rear_fog_light_of_Ford_Focus_Mk_I.jpg) |
| 52 et 92 | Feux diurnes | `media/Daytime_running_lights.jpg` | Thermos | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:LED_DaytimeRunningLights.jpg) |
| 5 et 69 ; 59 et 97 | Essuie-glaces avant et arrière | `media/Wiper_stalk.jpg` | Bindydad123 | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:2020_Toyota_Yaris_1.5_G_85.jpg) |
| 6 | Plaque d’immatriculation | `media/Plate_France.jpg` | Aciarium | CC BY 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:DSC05460_BK-604-DX_French_License_Plate,_Rear,_2023-10.jpg) |
| 10 | Balai d’essuie-glace | `media/Wiper_blade.jpg` | Jacek Rużyczka | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Used_Michelin_8019_windshield_wiper_blade_tip.jpg) |
| 13 et 73 ; 21 et 79 ; 49 et 93 | Dégivrage arrière ; air vers le pare-brise ; recyclage de l’air | `media/Climate_controls.jpg` | Qurren | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:1st_gen_Honda_Fit_manual_air_conditioner_console.jpg) |
| 15 et 75 ; 23 ; 27 et 83 ; 39 et 89 ; 63 et 99 | Voyants : huile, batterie, température, ceinture, pneus | `media/Warning_lights.jpg` | Wiki LIC | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Seat_Mii_dashboard.jpg) |
| 29 | Portière mal fermée | `media/Door_open_display.jpg` | Shixart1985 | CC BY 2.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Dashboard_display_showing_warning_lights_in_a_vehicle_during_nighttime_driving.jpg) |
| 28 ; 44 | Catadioptres ; feux de recul | `media/Reversing_light.jpg` | Pava | CC BY-SA 3.0 IT | [page Commons](https://commons.wikimedia.org/wiki/File:%22_11_-_ITALY_-_Alfa_Romeo_Giulietta_reversing_light.jpg) |
| 60 et 62 | Coffre ouvert (photo recadrée) | `media/Trunk_open.jpg` | AIMHO’S REBELLION 8490s | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:2018_HYUNDAI_Creta_facelift_1.6_Brunei_(Trunk_open_view).jpg) |
| 26 et 82 | Feux de croisement | `media/Dipped_beam.jpg` | Ballista | CC BY-SA 3.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Xenon_light.JPG) |
| 38 et 86 | Plaque des pressions des pneus | `media/Tyre_placard.jpg` | Bindydad123 | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:2020_Mazda_3_Liftback_2.0_SkyActiv-G_High_Plus_82.jpg) |
| 45 | Bouton de l’appui-tête (photo recadrée) | `media/Headrest.jpg` | Santeri Viinamäki | CC BY-SA 4.0 | [page Commons](https://commons.wikimedia.org/wiki/File:Car_head_restraint.jpg) |
| 30 | Feux de position arrière allumés | `media/Position_lights.jpg` | Pava | CC BY-SA 3.0 IT | [page Commons](https://commons.wikimedia.org/wiki/File:%22_12_-_ITALY_-_ALFA_ROMEO_GIULIETTA_PADOVA_Hatchback_rear_light_black.JPG) |

## Les priorités en schémas

Depuis l’accueil, **Les priorités en schémas** présente 10 situations : priorité à droite, sortie de parking, cédez-le-passage, stop, rond-point, tourner à gauche, route prioritaire, feux, agent de circulation et véhicules d’urgence. Chaque schéma est une vue de dessus dessinée dans `priorites.js` ; des numéros indiquent l’ordre de passage, expliqué dans la légende. Une question d’entraînement corrigée termine chaque situation. Les questions du quiz qui montrent un carrefour, un stop, un cédez-le-passage ou un rond-point utilisent les mêmes dessins, sans numéros. Le bouton **Écouter** de cette rubrique utilise la voix de l’appareil : ces textes n’ont pas de MP3 enregistré.

**Lecture auto** active ou coupe la lecture des questions. **Écouter** relance la lecture et **Arrêter** l’interrompt. Répondre coupe la voix. Le mode local exige une voix française installée. Les images et vidéos sont enregistrées au premier chargement. Les MP3 nécessitent une connexion à la première écoute puis sont mis en cache, selon le navigateur et l’espace disponible.

## Voix intégrée · v15

Les 517 questions, les propositions, les 100 fiches et les 67 cours disposent de pistes françaises générées avec Piper et [SIWIS medium](https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/siwis/medium/MODEL_CARD). [Corpus SIWIS](https://datashare.is.ed.ac.uk/handle/10283/2353) sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Les fichiers sont synthétiques. Le modèle et le moteur ne sont pas distribués avec le site.

Le lecteur réutilise un seul élément audio. Il suit les choix mélangés à l’écran avec une piste par lettre et par proposition. Après modification des textes, mettre à jour les enregistrements et les correspondances dans `tracks.js`. Les fichiers de cours sont numérotés à partir de zéro, dans l’ordre des sous-thèmes.
