// Repères indicatifs. Les numéros viennent de ECF_DATA, y compris les doublons.
window.Reperes=(()=>{
  const photos={
    mirror:["Rear-view_mirror","Dcoetzee (attribution présumée)","DP","Languette sous le rétroviseur intérieur"],
    light:["Hazard_warning_flasher_button","Santeri Viinamäki","SA","Commande des feux de détresse"],
    dash:["Renault_Clio_Phase_2_interior","ContextCreator","CC0","Poste de conduite d’une Renault Clio"],
    battery:["Car_battery","Azorbli","SA","Batterie à droite sur cette photo"],
    oil:["Checking_the_oil_level_in_a_car_engine","Nenad Stojković / Shixart1985","BY","Extrémité de la jauge d’huile"],
    jet:["Car_windscreen_washer","Santeri Viinamäki","SA","Gicleur sur le capot"],
    tread:["Treadwear_indicators","Schumi4ever","SA","Témoins entourés dans les rainures"],
    tire:["Tire_code","Schumi4ever","SA","Inscriptions sur le flanc du pneu"]
  };
  const licenses={SA:["CC BY-SA 4.0","by-sa/4.0"],BY:["CC BY 2.0","by/2.0"],CC0:["CC0","zero/1.0"],DP:["Domaine public"]};
  // Photos réelles sans vidéo, toutes issues de Wikimedia Commons (licences libres).
  // [fichier dans media/, auteur, licence, adresse de la licence, page source sur Commons, légende]
  const CC="https://creativecommons.org/licenses/", WC="https://commons.wikimedia.org/wiki/File:";
  const stills={
    washer:["Washer_fluid_filling","Hamedog (Wikipédia en anglais)","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"Man_pouring_windshield_washer_fluid.jpg","Le lave-glace se verse dans ce bocal, capot ouvert"],
    brake:["Brake_fluid_reservoir","Frettie","CC BY 3.0",CC+"by/3.0/",WC+"Brake_fluid_reservoir_in_%C5%A0koda_Fabia_I.jpg","Réservoir de liquide de frein : le niveau doit rester entre MIN et MAX"],
    coolant:["Coolant_expansion_tank","StefanNWiki","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Motorraum_VW_Caddy_(2K)_EcoFuel.jpg","Vase d’expansion : réservoir blanc à gros bouchon bleu, en haut à gauche. Le bouchon bleu clair en dessous est celui du lave-glace"],
    oilcap:["Oil_filler_cap","Frettie","CC BY 3.0",CC+"by/3.0/",WC+"Cover_of_refill_oil_tank_in_1,2_HTP_engine_in_%C5%A0koda_Fabia_I.jpg","Bouchon de remplissage d’huile, marqué d’une burette"],
    bulbfront:["Headlight_bulb","Marek Ślusarczyk (Tupungato)","CC BY 3.0",CC+"by/3.0/",WC+"045_Replacing_car_headlight_bulb_-_HIR2_type_12V_halogen_lightbulb_for_Toyota_Auris.jpg","Ampoule de phare retirée par l’arrière du bloc optique, capot ouvert"],
    fuel:["Fuel_filler_cap","Mariordo (Mario Roberto Durán Ortiz)","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"2012_Camry_fuel_filler_cap_04_2014_141619.jpg","Bouchon du réservoir, derrière la trappe à carburant ouverte"],
    isofix:["Isofix_anchorpoints","Tetris L","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"Isofix_anchorpoints.jpg","Les deux anneaux Isofix (encadrés), entre l’assise et le dossier"],
    airbag:["Passenger_airbag_switch","Vauxford","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"2019_Peugeot_Traveller_Business_BlueHDi_2.0_12V_Outlet_%26_Passenger_Airbag_Switch.jpg","Commande à clé de l’airbag passager (ON / OFF), côté passager"],
    triangle:["Warning_triangle","Roulex 45","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"Triangle_de_pr%C3%A9signalisation.JPG","Triangle de présignalisation déplié au bord de la route"],
    vest:["Safety_vest","Magnus Mertens","CC BY-SA 2.0 DE",CC+"by-sa/2.0/de/",WC+"Warnweste_gelb.jpg","Gilet haute visibilité à bandes réfléchissantes"],
    constat:["Constat_amiable","Crickxson","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Constat-amiable-d-accident-automobile.png","Formulaire de constat amiable d’accident automobile"],
    ethylo:["Breath_alcohol_tube","Capaccio","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"Blaaspijpje.JPG","Éthylotest chimique : tube à cristaux jaunes"],
    leveling:["Headlight_switch","Shixart1985","CC BY 2.0",CC+"by/2.0/",WC+"Close-up_on_the_headlight_switch_control_buttons.jpg","Molette de hauteur des feux : la roulette de droite, sous le symbole du phare"],
    fogswitch:["Headlight_switch","Shixart1985","CC BY 2.0",CC+"by/2.0/",WC+"Close-up_on_the_headlight_switch_control_buttons.jpg","Symboles des feux de brouillard, à gauche de la commande des feux"],
    thirdbrake:["Third_brake_light","Pava","CC BY-SA 3.0 IT",CC+"by-sa/3.0/it/",WC+"%22_12_-_ITALY_-_FIAT_Panda_2011_-_third_brake_light_and_rear_window_01.jpg","Troisième feu stop allumé, en haut de la lunette arrière"],
    repeater:["Side_turn_signal","Frettie","CC BY 3.0",CC+"by/3.0/",WC+"Turning_lights_on_side_of_%C5%A0koda_Fabia_I.jpg","Répétiteur latéral de clignotant, sur le côté de la voiture"],
    cruise:["Cruise_control_stalk","Santeri Viinamäki","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Cruise_control_Citroen_Xsara.jpg","Commande du régulateur de vitesse, marquée CRUISE"],
    rearfog:["Rear_fog_light","Frettie","CC BY 3.0",CC+"by/3.0/",WC+"Rear_fog_light_of_Ford_Focus_Mk_I.jpg","Feu de brouillard arrière, dans le pare-chocs (éteint ici)"],
    drl:["Daytime_running_lights","Thermos","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"LED_DaytimeRunningLights.jpg","Feux diurnes à LED allumés dans le phare avant"],
    wipers:["Wiper_stalk","Bindydad123","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"2020_Toyota_Yaris_1.5_G_85.jpg","Manette des essuie-glaces : chaque cran augmente la vitesse"],
    rearwiper:["Wiper_stalk","Bindydad123","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"2020_Toyota_Yaris_1.5_G_85.jpg","La bague au bout de la manette, marquée d’une vitre arrière, commande l’essuie-glace arrière"],
    plate:["Plate_France","Aciarium","CC BY 4.0",CC+"by/4.0/",WC+"DSC05460_BK-604-DX_French_License_Plate,_Rear,_2023-10.jpg","Plaque d’immatriculation française : propre, tous les caractères lisibles"],
    blade:["Wiper_blade","Jacek Rużyczka","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Used_Michelin_8019_windshield_wiper_blade_tip.jpg","Balai d’essuie-glace : la lame en caoutchouc doit être souple, sans coupure"],
    defrost:["Climate_controls","Qurren","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"1st_gen_Honda_Fit_manual_air_conditioner_console.jpg","Dégivrage de la lunette arrière : le bouton en haut à gauche (rectangle aux flèches ondulées), avec son témoin"],
    windscreen:["Climate_controls","Qurren","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"1st_gen_Honda_Fit_manual_air_conditioner_console.jpg","Air vers le pare-brise : tourner le bouton de gauche sur le symbole du pare-brise, en bas à droite de ce bouton"],
    recirc:["Climate_controls","Qurren","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"1st_gen_Honda_Fit_manual_air_conditioner_console.jpg","Recyclage de l’air : le levier du haut, côté voiture avec une flèche qui tourne à l’intérieur"],
    oilwarn:["Warning_lights","Wiki LIC","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Seat_Mii_dashboard.jpg","Pression d’huile : la burette rouge, à droite du thermomètre (ici tous les voyants s’allument au démarrage)"],
    battwarn:["Warning_lights","Wiki LIC","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Seat_Mii_dashboard.jpg","Défaut de batterie : le rectangle rouge avec + et −, en bas à droite (ici tous les voyants s’allument au démarrage)"],
    tempwarn:["Warning_lights","Wiki LIC","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Seat_Mii_dashboard.jpg","Température du liquide de refroidissement : le thermomètre rouge sur les vaguelettes, à droite (ici tous les voyants s’allument au démarrage)"],
    beltwarn:["Warning_lights","Wiki LIC","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Seat_Mii_dashboard.jpg","Ceinture non bouclée : la silhouette rouge avec une ceinture, en haut (ici tous les voyants s’allument au démarrage)"],
    tpms:["Warning_lights","Wiki LIC","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Seat_Mii_dashboard.jpg","Pression des pneus : le pneu orange avec un point d’exclamation, en haut (ici tous les voyants s’allument au démarrage)"],
    doorwarn:["Door_open_display","Shixart1985","CC BY 2.0",CC+"by/2.0/",WC+"Dashboard_display_showing_warning_lights_in_a_vehicle_during_nighttime_driving.jpg","Portière mal fermée : l’écran du compteur montre la voiture avec une porte ouverte"],
    reverse:["Reversing_light","Pava","CC BY-SA 3.0 IT",CC+"by-sa/3.0/it/",WC+"%22_11_-_ITALY_-_Alfa_Romeo_Giulietta_reversing_light.jpg","Feu de recul allumé : la lumière blanche dans le feu arrière gauche"],
    reflector:["Reversing_light","Pava","CC BY-SA 3.0 IT",CC+"by-sa/3.0/it/",WC+"%22_11_-_ITALY_-_Alfa_Romeo_Giulietta_reversing_light.jpg","Catadioptres : les bandes rouges en bas du pare-chocs arrière, qui renvoient la lumière"],
    trunk:["Trunk_open","AIMHO’S REBELLION 8490s","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"2018_HYUNDAI_Creta_facelift_1.6_Brunei_(Trunk_open_view).jpg","Coffre ouvert : le crochet en haut du hayon se verrouille dans la gâche au bord du coffre"],
    lowbeam:["Dipped_beam","Ballista (Wikipédia en anglais)","CC BY-SA 3.0",CC+"by-sa/3.0/",WC+"Xenon_light.JPG","Feux de croisement allumés : la lentille éclairée du projecteur avant"],
    placard:["Tyre_placard","Bindydad123","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"2020_Mazda_3_Liftback_2.0_SkyActiv-G_High_Plus_82.jpg","Plaque des pressions dans l’encadrement de porte : à droite, la voiture chargée ; la flèche sous la roue arrière donne 290 kPa, soit 2,9 bars"],
    headrest:["Headrest","Santeri Viinamäki","CC BY-SA 4.0",CC+"by-sa/4.0/",WC+"Car_head_restraint.jpg","Appui-tête : appuyer sur le petit bouton du guide, à la base de la tige de droite, puis monter ou descendre l’appui-tête"],
    position:["Position_lights","Pava","CC BY-SA 3.0 IT",CC+"by-sa/3.0/it/",WC+"%22_12_-_ITALY_-_ALFA_ROMEO_GIULIETTA_PADOVA_Hatchback_rear_light_black.JPG","Feux de position allumés à l’arrière : deux feux rouges, de chaque côté ; à l’avant, ce sont de petits feux blancs"]
  };
  function still(key){
    const [file,author,license,licenseUrl,page,alt]=stills[key];
    return `<figure class="real still">
      <img src="media/${file}.jpg" alt="${alt}" loading="lazy" decoding="async">
      <figcaption><strong>${alt}</strong><span>Photo réelle</span></figcaption>
      <p class="credit">Photo : <a href="${page}" target="_blank" rel="noopener">${author}</a> · <a href="${licenseUrl}" target="_blank" rel="noopener">${license}</a> · Wikimedia Commons</p>
    </figure>`;
  }
  function media(key){
    if(stills[key])return still(key);
    const [file,author,lic,alt]=photos[key], [name,path]=licenses[lic];
    const url=lic==="CC0"?"publicdomain":"licenses";
    const rights=path?`<a href="https://creativecommons.org/${url}/${path}/" target="_blank" rel="noopener">${name}</a>`:name;
    return `<figure class="real">
      <video playsinline controls preload="none" poster="media/${file}.jpg" src="media/${file}.mp4" aria-label="${alt}, vidéo muette sous-titrée" onplay="TTS.cancel()"></video>
      <figcaption><strong>${alt}</strong><span>Vidéo guidée · 9 s</span></figcaption>
      <details><summary>Photo et licence</summary><a href="https://commons.wikimedia.org/wiki/File:${file}.jpg" target="_blank" rel="noopener">${author}</a> · Wikimedia Commons · ${rights}. Vidéo annotée sous la même licence.</details>
    </figure>`;
  }
  const groups=[
    ["Poste de conduite","1 65","Cherche la molette avec un phare et des chiffres, souvent à gauche du volant.","leveling"],
    ["Sous le capot","2 50","Cherche le bouchon avec un pare-brise et des jets. Les gicleurs se trouvent à l’extérieur du réservoir.","washer"],
    ["Habitacle","3 67","Regarde sous le miroir. Sur certains modèles, le passage en mode nuit est automatique.","mirror"],
    ["Roues","4 68","Observe la partie entre la jante et la bande de roulement. Repère toute coupure ou bosse.","tire"],
    ["Poste de conduite","5 69","Repère la commande des essuie-glaces et ses positions de vitesse.","wipers"],
    ["Avant et arrière","6","Compare les deux plaques et vérifie que tous les caractères sont lisibles.","plate"],
    ["Habitacle","7 71","Repère le gilet à bandes réfléchissantes à portée de main.","vest"],
    ["Sous le capot","8 70","Repère les graduations du réservoir de liquide de frein sans ouvrir le bouchon.","brake"],
    ["Documents","9 41","Repère le certificat d’immatriculation parmi les documents du véhicule."],
    ["Vitrages","10","Regarde les lames en caoutchouc au contact de la vitre.","blade"],
    ["Tableau de bord","11","Cherche la petite pompe à carburant et la jauge associée.","dash"],
    ["Sous le capot","12 72","Repère le vase d’expansion et ses graduations. Ne l’ouvre jamais à chaud.","coolant"],
    ["Console centrale","13 73","Le rectangle avec des flèches ondulées représente la lunette arrière. Le symbole du pare-brise est courbé.","defrost"],
    ["Avant et arrière","14 74","Repère les clignotants du côté du trottoir, y compris le répétiteur latéral.","repeater"],
    ["Tableau de bord","15 75","Cherche la burette avec une goutte. Ce voyant concerne la pression d’huile.","oilwarn"],
    ["Arrière","16","Observe le ou les feux rouges de brouillard à l’arrière.","rearfog"],
    ["Habitacle","17 77","Identifie l’éthylotest parmi les équipements du véhicule.","ethylo"],
    ["Avant et arrière","18 76","Observe les clignotants des deux côtés du véhicule.","light"],
    ["Poste de conduite","19","Cherche le levier de verrouillage sous la colonne de direction.","dash"],
    ["Avant","20 78","Repère les projecteurs avant. Le voyant des feux de route est bleu."],
    ["Console centrale","21 79","Cherche le pare-brise courbé avec des flèches montantes sur la commande de ventilation.","windscreen"],
    ["Sous le capot","22 80","Distingue la tige de mesure du bouchon de remplissage.","oil"],
    ["Tableau de bord","23","Repère le rectangle avec les signes plus et moins.","battwarn"],
    ["Sous le capot","24","Repère le bloc avec deux bornes. Son emplacement dépend du modèle.","battery"],
    ["Tableau de bord","25 55 81","Repère le témoin de freinage sur le combiné d’instruments.","dash"],
    ["Avant","26 82","Observe les projecteurs avant. Le symbole des feux de croisement a des rayons inclinés.","lowbeam"],
    ["Tableau de bord","27 83","Cherche le thermomètre au-dessus de vaguelettes.","tempwarn"],
    ["Arrière","28","Repère les catadioptres qui renvoient la lumière des autres véhicules.","reflector"],
    ["Tableau de bord","29","Cherche la silhouette d’une voiture avec une porte ouverte.","doorwarn"],
    ["Avant et arrière","30","Repère les feux de position aux deux extrémités du véhicule.","position"],
    ["Console centrale","31 85","Repère le bouton marqué d’un double triangle.","light"],
    ["Roues","32 84","Sur le flanc, cherche un symbole ou la mention TWI. Il indique où trouver le relief dans la rainure montré ici.","tread"],
    ["Poste de conduite","33","Cherche le repère du régulateur, souvent marqué CRUISE.","cruise"],
    ["Arrière","34","Repère la trappe sur le côté du véhicule, puis le bouchon derrière elle.","fuel"],
    ["Poste de conduite","35","Repère le symbole du klaxon sur le volant, sans appuyer.","dash"],
    ["Sous le capot","36","Cherche le bouchon portant une burette sur le moteur. La jauge sert à mesurer le niveau.","oilcap"],
    ["Habitacle","37 87","Regarde côté passager, sur le flanc du tableau de bord ou dans la boîte à gants selon le modèle.","airbag"],
    ["Roues","38 86","Cherche l’étiquette dans l’encadrement de porte ou la trappe à carburant. Lis la ligne correspondant au véhicule chargé.","placard"],
    ["Tableau de bord","39 89","Repère la silhouette traversée par une ceinture diagonale.","beltwarn"],
    ["Arrière","40","Regarde les petites lampes qui éclairent la plaque arrière."],
    ["Places arrière","42 88","Cherche la commande sur le chant de la portière arrière ouverte."],
    ["Poste de conduite","43 91","Cherche le symbole orange des feux de brouillard arrière, avec les rayons vers la droite.","fogswitch"],
    ["Arrière","44","Repère les feux blancs de recul.","reverse"],
    ["Poste de conduite","45","Repère le bouton à la base d’une tige de l’appui-tête.","headrest"],
    ["Arrière","46 90","Pense aussi au troisième feu stop, situé plus haut.","thirdbrake"],
    ["Tableau de bord","47","Cherche les témoins lumineux sur le combiné d’instruments.","dash"],
    ["Avant","48 64","Repère la commande intérieure puis le verrou sous le bord avant du capot."],
    ["Console centrale","49 93","Repère la silhouette de voiture avec une flèche qui tourne à l’intérieur.","recirc"],
    ["Poste de conduite","51 95","Repère le phare bleu avec des rayons horizontaux."],
    ["Avant","52 92","Cherche les feux de jour dans les blocs optiques avant ou le pare-chocs.","drl"],
    ["Documents","53","Repère le formulaire de constat parmi les documents.","constat"],
    ["Coffre","54 94","Regarde sous le plancher du coffre ou dans les rangements latéraux.","triangle"],
    ["Avant","56 96","Repère l’arrière du bloc optique sous le capot. L’accès varie selon le modèle.","bulbfront"],
    ["Poste de conduite","57","Cherche la commande du limiteur, souvent marquée LIM."],
    ["Coffre","58 98","Cherche la trappe derrière le feu dans la garniture du coffre."],
    ["Poste de conduite","59 97","Cherche le dessin rectangulaire de la vitre arrière avec un balai.","rearwiper"],
    ["Coffre","60 62","Repère la poignée du hayon puis le verrou au seuil du coffre.","trunk"],
    ["Places arrière","61","Cherche les deux ancrages entre l’assise et le dossier.","isofix"],
    ["Tableau de bord","63 99","Repère le symbole en forme de pneu avec un point d’exclamation.","tpms"],
    ["Avant","66 100","Cherche les buses sur le capot, à la base du pare-brise ou sur les balais.","jet"]
  ];
  const byId=new Map();
  for(const [zone,ids,hint,photo] of groups)
    for(const n of ids.split(" "))byId.set(+n,{zone,hint,photo});
  function diagram(zone){
    const areas={
      "Avant":[[41,60]],"Arrière":[[270,60]],"Avant et arrière":[[41,60],[270,60]],
      "Roues":[[81,19],[235,19],[81,101],[235,101]],"Coffre":[[247,60]],
      "Sous le capot":[[74,60]],"Vitrages":[[112,60],[219,60]],
      "Poste de conduite":[[142,39]],"Console centrale":[[143,60]],
      "Tableau de bord":[[128,38]],"Habitacle":[[163,60]],"Places arrière":[[193,60]]
    };
    if(!areas[zone])return "";
    return `<svg viewBox="0 0 310 120" class="carMap" role="img" aria-label="Vue de dessus, avant à gauche. Zone indicative — ${zone}">
      <path d="M25 51L14 60 25 69" fill="none" stroke="#7195c2" stroke-width="4"/>
      <path d="M63 20H99 M217 20H253 M63 100H99 M217 100H253" stroke="#0f203a" stroke-width="16" stroke-linecap="round"/>
      <rect x="36" y="17" width="240" height="86" rx="29" fill="#d2e3f6" stroke="#7195c2" stroke-width="2"/>
      <path d="M126 24Q95 60 126 96H211Q234 60 211 24Z" fill="#243d5c"/>
      <path d="M129 25V95M207 25V95" stroke="#82a7ce" stroke-width="3"/>
      <g fill="#7394ba"><rect x="145" y="29" width="24" height="25" rx="7"/><rect x="145" y="66" width="24" height="25" rx="7"/><rect x="181" y="29" width="19" height="62" rx="6"/></g>
      <circle cx="136" cy="41" r="7" stroke="#fff" fill="none"/>
      <path d="M269 30V42M269 78V90" stroke="#da5252" stroke-width="6"/>
      ${areas[zone].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" stroke="#162b47" stroke-width="2" fill="#ffce44"/><circle cx="${x}" cy="${y}" r="4" fill="#142743"/>`).join("")}</svg>`;
  }
  // Pictogrammes simplifiés, visibles seulement après révélation.
  const symbols=[
    [[13,73],'<rect x="7" y="12" width="50" height="42" rx="4"/><path d="M19 48c7-9-6-13 0-22m13 22c7-9-6-13 0-22m13 22c7-9-6-13 0-22M15 28l4-6 4 6m5 0 4-6 4 6m5 0 4-6 4 6"/>'],
    [[23],'<path d="M6 19h52v30H6zm9 0v-6h8v6m18 0v-6h8v6M13 34h10m17 0h10m-5-5v10"/>'],
    [[15,75],'<path d="M8 24h23l6 5 18-8 3 4-19 14H12L4 29zM20 24v-7m-6 0h12"/><path d="M53 34q-9 13 0 13 9 0 0-13" fill="currentColor"/>'],
    [[51,95,20,78],'<path d="M32 13v38c34 0 34-38 0-38M6 16h18M6 24h18M6 32h18M6 40h18M6 48h18"/>'],
    [[26,82],'<path d="M32 13v38c34 0 34-38 0-38M6 23l18-7M6 31l18-7M6 39l18-7M6 47l18-7M6 55l18-7"/>'],
    [[27,83],'<path d="M29 34V10a3 3 0 0 1 6 0v24a8 8 0 1 1-6 0M36 13h8m-8 7h8m-8 7h8M5 51q7-5 14 0t14 0 14 0 12 0M5 58q7-5 14 0t14 0 14 0 12 0"/>'],
    [[63,99],'<path d="M16 10Q-3 44 17 51H47Q67 44 48 10M32 17v16M32 41v1M14 54h36"/>'],
    [[31,85,18,76],'<path d="M32 7 59 54H5ZM32 22 46 46H18Z"/>'],
    [[2,50],'<path d="M6 33Q32 17 58 33L50 51Q32 41 14 51ZM32 45Q28 5 6 17M32 45Q36 5 58 17M32 27V7" stroke-dasharray="116 0 5 5"/>']
  ];
  function symbol(n){
    const row=symbols.find(([ids])=>ids.includes(n));
    return row?`<svg class="symbol" aria-label="Pictogramme simplifié" role="img" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${row[1]}</svg>`:"";
  }
  function guide(n){
    const {zone,hint,photo}=byId.get(n);
    return `<aside class="guide">${diagram(zone)}<div>${symbol(n)}<b>${zone}</b><p>${hint}</p><small>Emplacement indicatif selon le modèle.</small></div></aside>${photo?media(photo):""}`;
  }
  const quiz={261:"mirror",273:"mirror",285:"mirror",299:"mirror",334:"tread",399:"light",445:"tread",446:"tire",447:"tire",449:"tire",451:"tire"};
  const kind=key=>photos[key]?"video":stills[key]?"photo":"";
  return {byId,guide,kind,quizMedia:id=>quiz[id]?media(quiz[id]):""};
})();
