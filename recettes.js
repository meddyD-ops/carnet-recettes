/* Recettes du carnet.
   Pour ajouter une recette : copier un bloc et changer l'id (unique, sans accent ni espace).
   Quantités qui suivent le nombre de parts : entre accolades, partout où elles apparaissent
   (ingrédients, étapes, astuces, notes). Syntaxe détaillée en tête de qte.js :
     {600 g}   {1-2 c. à soupe}   {2 gousse|gousses}   {#5 œuf|œufs}
   Un nombre hors accolades (temps, température, taille) ne change jamais.
   img: null affiche un cadre "photo à venir".
   Étape : ["Titre", "Texte", minuteur en secondes (facultatif), ["repère", ...] (facultatif)].
   Les repères listent sous l'étape les ingrédients qu'elle utilise : un mot sans accent qui ne
   désigne qu'une ligne d'ingrédient ("1:soja" = chercher dans le groupe 1, en comptant depuis 0 ;
   "mot={1 orange|oranges} (jus)" = libellé imposé). node outils/test_qte.js vérifie tout. */
window.RECETTES = [
{
  id: "epaule-agneau-cepes", titre: "Épaule d'agneau aux cèpes",
  sous: "Braisée au vin rouge en cocotte au four, avec une poêlée de champignons",
  cat: "Plats", cuisine: "France", tags: ["agneau", "champignons", "four", "cocotte", "chanterelles", "cèpes", "viande", "mijoté", "vin rouge", "hiver", "épaule", "souris"],
  img: "img/epaule-agneau-cepes.jpg", pdf: "fiches/epaule-agneau-cepes.pdf",
  portions: { n: 4, u: "parts" }, total: 235,
  temps: [["35 min", "Préparation"], ["3 h", "Four"], ["20 min", "Sauce et poêlée"]],
  nutri: [740, 52, 51, 14, 4], nutriNote: "Par part, sans la purée ni la polenta. Estimation indicative.",
  ingr: [
    ["Viande et braisage", ["{1150 g} d'épaule d'agneau désossée", "Ficelle de cuisine", "{2 c. à soupe} d'huile", "{1 oignon|oignons} en petits dés", "{2 carotte|carottes} en petits dés", "{1 branche|branches} de céleri en petits dés", "{4 gousse|gousses} d'ail écrasée{|s}", "{1 c. à soupe} de concentré de tomate", "{400 ml} de vin rouge sec (côtes-du-rhône)", "{300 ml} de fond de volaille léger ({2 c. à café} rases de poudre)", "{30 g} de cèpes séchés (ou mélange aux cèpes)", "{250 ml} d'eau chaude", "{3 branche|branches} de thym", "{2 feuille|feuilles} de laurier", "Sel, poivre"]],
    ["Poêlée", ["{250 g} de chanterelles", "{250 g} de pleurotes", "{1 échalote|échalotes} ciselée{|s}", "{2 c. à soupe} d'huile", "{30 g} de beurre", "{2 c. à soupe} de persil haché"]],
    ["Finition", ["{15 g} de beurre froid", "Purée maison ou polenta crémeuse"]]
  ],
  etapes: [
    ["Préparation", [
      ["Réhydrater les cèpes (20 min)", "Mets les cèpes dans l'eau chaude, juste couverts. Presse-les, puis filtre l'eau dans un filtre à café et garde-la.", 1200, ["cepes", "eau chaude"]],
      ["Ficeler et dorer l'épaule (12 à 15 min)", "Replie l'épaule sur elle-même et ficelle-la sans trop serrer. Sale légèrement et poivre. Dans la cocotte, dore-la entière dans l'huile sur toutes les faces. Réserve.", 810, ["epaule", "0:huile"]],
      ["Faire revenir les légumes (6 à 8 min)", "Dans la même cocotte, fais revenir l'oignon, les carottes et le céleri. Ajoute ensuite l'ail et le concentré, et remue 1 min.", 420, ["oignon", "carotte", "celeri", "gousse", "concentre"]],
      ["Réduire le vin", "Verse le vin, gratte les sucs et laisse réduire de moitié.", ["vin"]]]],
    ["Cuisson au four", [
      ["Mouiller", "Préchauffe le four à 160 °C. Délaie la poudre de fond dans un peu d'eau froide, puis complète avec de l'eau chaude. Pose la viande sur les légumes, côté gras vers le haut, puis mets autour les cèpes, le thym et le laurier. Verse toute l'eau des cèpes, puis le fond petit à petit : arrête-toi quand le liquide arrive à mi-hauteur de la viande. S'il reste du fond, garde-le pour la sauce. Porte à frémissement.", ["fond={300 ml} de fond de volaille", "thym", "laurier"]],
      ["Braiser à couvert (2 h 30)", "Enfourne à couvert. Retourne l'épaule à mi-cuisson et commence à tester vers 2 h.", 9000],
      ["Colorer à découvert (30 min)", "Découvre et poursuis la cuisson. C'est prêt quand la fourchette entre et tourne sans forcer (environ 95 °C à cœur).", 1800]]],
    ["Sauce et poêlée", [
      ["Finir la sauce", "Garde l'épaule au chaud, couverte. Filtre le jus, récupère les cèpes et dégraisse bien. Réduis jusqu'à ce que la sauce nappe la cuillère, puis ajoute le beurre froid hors du feu. Goûte et sale seulement là.", ["froid"]],
      ["Poêler les chanterelles (8 à 10 min)", "Nettoie-les au pinceau et ouvre les plus grosses en deux. Poêle-les à feu vif avec la moitié de l'huile : laisse toute leur eau s'évaporer, puis dore-les. Réserve.", 540, ["chanterelles", "1:huile={1 c. à soupe} d'huile"]],
      ["Poêler les pleurotes (6 à 8 min)", "Déchire les pleurotes et dore-les à feu vif avec le reste de l'huile. Remets les chanterelles, baisse le feu, ajoute le beurre et l'échalote, et poursuis 2 min. Sale, puis ajoute le persil.", 420, ["pleurotes", "1:huile={1 c. à soupe} d'huile", "echalote", "1:beurre", "persil"]],
      ["Servir", "Retire la ficelle et coupe l'épaule en tranches épaisses. Remets les cèpes dans la sauce, nappe la viande et dépose la poêlée dessus au dernier moment. Sers avec la purée ou la polenta."]]]
  ],
  astuces: [
    "La veille, c'est encore meilleur : va jusqu'à la fin de la cuisson au four, filtre le jus chaud et récupère les cèpes. Remets la viande et les cèpes dans le jus non réduit, laisse tiédir, puis mets au frigo à couvert dans les 2 h.",
    "Le jour même : retire la graisse figée et la ficelle, puis coupe la viande froide en belles tranches. Porte le tout à frémissement dans le jus et réchauffe 25 à 30 min à 160 °C à couvert, jusqu'à ce que ce soit bien chaud à cœur. Réduis alors la sauce (10 à 15 min) et fais la poêlée en même temps.",
    "Version souris : {#4 souris|souris} d'environ 400 g, mêmes temps de cuisson, sans ficelle. Réchauffage de 35 à 45 min. Souris de 300 g : 2 h à 2 h 30 de four ; de 500 g : jusqu'à 3 h 30.",
    "Si la fourchette résiste, recouvre et teste toutes les 20 à 30 min. S'il reste un os dans l'épaule, garde-le : il donne du goût.",
    "Champignons : à défaut de chanterelles ou de pleurotes, prends des bruns de Paris ou des girolles. Surgelées, poêle-les à part sans décongélation.",
    "Fond en poudre : volontairement sous-dosé, car il est salé et la sauce réduit beaucoup. Un fond de veau ou d'agneau convient aussi.",
    "Sauce trop liquide : {1 c. à café} de maïzena délayée dans un peu d'eau froide, puis un bouillon."
  ],
  source: "Recette composée avec Claude, inspirée de Daring Gourmet (daringgourmet.com). Photo d'illustration (version souris).",
  avec: []
},
{
  id: "choucroute", titre: "Choucroute garnie",
  sous: "Version rapide en cocotte : choucroute au riesling, palette, poitrine fumée, Morteau et saucisses",
  cat: "Plats", cuisine: "France", tags: ["choucroute", "porc", "cocotte", "saucisses", "viande", "mijoté", "pommes de terre", "hiver"],
  img: "img/choucroute.jpeg", pdf: "fiches/choucroute.pdf",
  portions: { n: 4, u: "parts" }, total: 85,
  temps: [["15 min", "Préparation"], ["45 min", "Mijotage"], ["25 min", "Saucisses"]],
  nutri: [950, 51, 70, 28, 8], nutriNote: "Par part, avec les pommes de terre, Morteau comptée à environ 300 g. Estimation indicative.",
  ingr: [
    ["Choucroute", ["{1 kg} de choucroute cuite au riesling", "{1 oignon|oignons} émincé{|s}", "{2 gousse|gousses} d'ail écrasée{|s}", "{1 c. à soupe} de graisse de canard (ou saindoux)", "{#10 baie|baies} de genièvre légèrement concassée{|s}", "{0.5 c. à café} de poivre concassé", "{2 feuille|feuilles} de laurier", "{150 ml} de vin blanc sec (riesling)", "{100 ml} de bouillon"]],
    ["Viandes", ["{300 g} de palette demi-sel", "{350 g} de poitrine fumée, en tranches épaisses", "{#2 saucisse|saucisses} de Francfort", "{#2 saucisse|saucisses} de Strasbourg", "{#1 saucisse|saucisses} de Morteau cuite{|s}"]],
    ["Pour servir", ["{350 g} de pommes de terre à chair ferme", "Moutarde forte", "Cornichons"]]
  ],
  etapes: [
    ["Préparation", [
      ["Blanchir la palette (5 min)", "Coupe la palette en tranches de 2 cm. Mets-les dans une casserole d'eau froide, porte à ébullition et laisse frémir 5 min. Égoutte et goûte un bout : si c'est encore très salé, recommence une fois avec de l'eau neuve.", 300, ["palette"]],
      ["Goûter la choucroute", "Goûte la choucroute : elle est déjà cuite au riesling, inutile de la rincer sauf si elle est trop salée ou trop acide. Égoutte-la très bien.", ["choucroute"]],
      ["Faire suer les oignons (5 à 7 min)", "Dans une cocotte, fais fondre la graisse de canard et fais suer les oignons à feu moyen, sans coloration.", 360, ["graisse", "oignon"]],
      ["Ajouter l'ail (1 min)", "Ajoute l'ail et remue 1 min, sans le colorer.", 60, ["gousse"]]]],
    ["Cuisson en cocotte", [
      ["Monter la cocotte", "Mets la palette et la poitrine au fond, sur les oignons. Ajoute la moitié de la choucroute, le genièvre, le poivre et le laurier, puis le reste de la choucroute.", ["poitrine", "genievre", "poivre", "laurier"]],
      ["Mouiller", "Verse le vin et le bouillon, sans recouvrir entièrement la choucroute. Porte à frémissement.", ["vin", "bouillon"]],
      ["Mijoter à couvert (45 min)", "Couvre et laisse mijoter à feu doux. Vérifie à mi-cuisson : si ça attache, ajoute un peu de bouillon. La palette doit être tendre et cuite à cœur.", 2700],
      ["Ajouter la Morteau (15 min)", "Enfonce la Morteau entière dans la choucroute, recouvre et poursuis à feu doux. Lance les pommes de terre au même moment.", 900, ["morteau"]],
      ["Cuire les pommes de terre (20 à 25 min)", "Cuis les pommes de terre épluchées dans l'eau salée, départ à froid, jusqu'à ce qu'un couteau rentre facilement.", 1350, ["pommes"]],
      ["Ajouter les saucisses (10 min)", "Pose les saucisses de Francfort et de Strasbourg sur la choucroute pour les 10 dernières minutes. S'il reste beaucoup de jus, laisse le couvercle entrouvert pour concentrer.", 600, ["francfort", "strasbourg"]],
      ["Servir", "Coupe la palette, la poitrine et la Morteau en tranches. Sers avec les pommes de terre, la moutarde et les cornichons."]]]
  ],
  astuces: [
    "Version au four, plus fondante : dessale la palette entière 2 h à l'eau froide, puis 1 h 15 à 180 °C à couvert et 20 à 30 min découvert, saucisses à la fin.",
    "La recette d'origine part d'une choucroute crue avec beaucoup de vin. Ta choucroute est déjà cuite au riesling : d'où la petite quantité de vin ici.",
    "Pas de sel : palette demi-sel, poitrine fumée et saucisses salent déjà largement le plat.",
    "Saucisses à la fin : elles sont précuites. Trop longtemps, le boyau éclate et la chair sèche.",
    "La veille, c'est encore meilleur : réchauffe doucement à couvert, puis quelques minutes découvert. Ajoute les saucisses au réchauffage.",
    "Congélation : oui pour la choucroute et la palette ; les saucisses perdent en texture, ajoute-les au réchauffage.",
    "Trop acide : plus de pommes de terre et de moutarde au service ; la prochaine fois, un peu plus de bouillon et un peu moins de vin.",
    "Graisse de canard : saindoux, gras de bacon ou beurre (moins fumé). Genièvre : carvi ({0.5 c. à café}), ou rien. Vin blanc : bouillon seul au besoin."
  ],
  source: "D'après Chef Dumas (micheldumas.com), quantités adaptées par Meddy à ses achats. Photo : La Cuisine d'Annie.",
  avec: []
},
{
  id: "nouilles-dan-dan", titre: "Nouilles complètes au bœuf haché façon Dan Dan",
  sous: "Avec du pak choï et des cacahuètes, sauce au beurre de cacahuète",
  cat: "Plats", cuisine: "Asie", tags: ["bœuf", "nouilles", "épicé", "rapide", "cacahuète", "pak choï", "viande", "dan dan"],
  img: "img/IMG_2332.jpeg", pdf: "fiches/nouilles-dan-dan.pdf",
  portions: { n: 4, u: "parts" }, total: 30,
  temps: [["25 à 35 min", "À table"], ["15 min", "Préparation"], ["10 min", "Cuisson"]],
  nutri: [799, 37, 42, 69, 8], nutriNote: "Par part, valeurs de la fiche HelloFresh d'origine, à prendre comme indicatives avec les quantités adaptées.",
  ingr: [
    ["Nouilles et légumes", ["{300 g} de nouilles de blé complet", "{2 pied|pieds} de pak choï", "{2 petit oignon|petits oignons}", "{2 gousse|gousses} d'ail", "{2 cm} de gingembre frais", "{0.5 piment|piments}", "{20 g} de cacahuètes non salées"]],
    ["Viande et cuisson", ["{400 g} de viande hachée de bœuf", "{4 c. à soupe} d'huile de tournesol"]],
    ["Sauce et épices", ["{4 c. à soupe} de beurre de cacahuète", "{40 ml} de sauce soja", "{4 c. à café} de vinaigre balsamique noir", "{1 c. à café} de sucre", "{1 c. à café} de coriandre moulue", "Poivre et sel"]]
  ],
  etapes: [
    ["Coupe, tranche, cisèle", [
      ["Eau des nouilles", "Porte à ébullition une casserole d'eau généreusement salée pour les nouilles."],
      ["Aromates", "Cisèle finement l'ail et les oignons. Râpe le gingembre, puis épépine et cisèle le piment (ça pique ! Dose-le selon ton goût). Concasse les cacahuètes.", ["gousse", "oignon", "gingembre", "piment", "salees"]],
      ["Pak choï", "Retire la base dure du pak choï, réserve un peu de ses feuilles vertes pour le dressage et cisèle-les finement. Coupe le reste du pak choï en petits morceaux.", ["pak"]]]],
    ["La poêle prend le relais", [
      ["Sauce", "Dans un bol, mets le beurre de cacahuète, le vinaigre balsamique noir, le sucre et la moitié de la sauce soja ({20 ml}). Mélange bien.", ["beurre", "vinaigre", "sucre", "soja={20 ml} de sauce soja"]],
      ["Ail et épices", "Fais chauffer l'huile de tournesol dans une poêle ou une sauteuse à feu moyen-vif. Fais revenir le piment, l'ail et la coriandre moulue 1 à 2 min. Attention : l'huile ne doit pas être trop chaude (pas de fumée), sinon l'ail brûle et devient amer. Baisse un peu le feu si besoin avant de l'ajouter.", 90, ["tournesol", "coriandre"]]]],
    ["C'est du tout cuit", [
      ["Bœuf et pak choï", "À feu vif, ajoute dans la poêle le bœuf, le gingembre, le reste de sauce soja ({20 ml}), les oignons et les morceaux de pak choï. Fais griller 4 à 5 min, jusqu'à ce que le bœuf soit cuit à cœur. Écrase la viande avec une spatule pour bien l'émietter.", 270, ["viande"]],
      ["Nouilles", "Pendant ce temps, mets les nouilles dans l'eau bouillante et fais-les cuire 3 à 4 min. Pendant la cuisson, délie-les avec deux fourchettes et prélève 2 à 3 c. à soupe d'eau de cuisson par personne, à ajouter au bol de sauce. Mélange.", 210, ["nouilles"]],
      ["Égoutter", "Égoutte les nouilles et rince-les sous l'eau chaude pour qu'elles ne collent pas."]]],
    ["Sur la route des saveurs", [
      ["Servir", "Répartis les nouilles dans des assiettes creuses ou de grands bols. Verse la sauce par-dessus, puis dispose le bœuf grillé et le pak choï sur les nouilles. Parsème du vert de pak choï ciselé et des cacahuètes. Mélange bien le tout avant de déguster !"]]]
  ],
  astuces: [
    "L'ail brûle très vite dans une huile trop chaude : il devient noir et amer en quelques secondes. Ajoute-le dès que l'huile est chaude mais avant qu'elle fume.",
    "Ajustements par rapport à la fiche HelloFresh : coriandre ramenée à {1 c. à café} au lieu de {3}."
  ],
  source: "D'après la fiche HelloFresh n° 324 (semaine 51, 2026), quantités adaptées.",
  avec: []
},
{
  id: "boeuf-brocoli", titre: "Bœuf au brocoli",
  sous: "Bavette saisie au wok, brocoli croquant, sauce d'huître et nouilles de blé",
  cat: "Plats", cuisine: "Asie", tags: ["bœuf", "viande", "nouilles", "wok", "brocoli", "rapide"],
  img: "img/IMG_2294.jpeg", pdf: "fiches/boeuf-brocoli.pdf",
  portions: { n: 4, u: "parts" }, total: 45,
  temps: [["30 min", "Préparation"], ["15 min", "Cuisson"]],
  nutri: [750, 49, 28, 72, 7], nutriNote: "Par part, nouilles comprises. Estimation indicative avec de la bavette ; un peu plus gras avec de la basse-côte. Sans les nouilles : env. 480 kcal.",
  avant: "Mets la viande 20 min au congélateur avant de l'émincer : elle se tranche beaucoup plus finement. Prépare tout (sauce, aromates, brocoli) avant d'allumer le wok, la cuisson va très vite.",
  ingr: [
    ["Bœuf mariné", ["{600 g} de bavette (ou de basse-côte)", "{30 ml} de sauce soja ({2 c. à soupe})", "{8 g} de maïzena ({1 c. à soupe})", "{15 ml} d'huile neutre ({1 c. à soupe})", "Poivre du moulin"]],
    ["Sauce", ["{200 ml} de bouillon de bœuf non salé (ou d'eau)", "{60 ml} de sauce d'huître ({4 c. à soupe})", "{45 ml} de sauce soja, de préférence réduite en sel ({3 c. à soupe})", "{8 g} de sucre ({2 c. à café})", "{15 ml} d'huile de sésame grillé ({1 c. à soupe})", "{8 g} de maïzena ({1 c. à soupe})"]],
    ["Légumes et aromates", ["{700 g} de brocoli frais (env. {2 tête|têtes})", "{4 gousse|gousses} d'ail", "{20 g} de gingembre frais (env. {3 cm})", "{4 oignon vert|oignons verts}"]],
    ["Nouilles et finition", ["{300 g} de nouilles de blé asiatiques sèches", "{1 c. à café} d'huile de sésame grillé", "{30 ml} d'huile neutre ({2 c. à soupe}) pour le wok", "{1 c. à soupe} de graines de sésame"]]
  ],
  etapes: [
    ["Mise en place", [
      ["Émincer", "Taille la viande en tranches très fines (3 à 4 mm), bien perpendiculairement aux fibres : c'est ce qui la rend tendre, surtout avec la bavette ou la basse-côte.", ["bavette"]],
      ["Mariner", "Mélange la viande avec la sauce soja, la maïzena, l'huile neutre et un bon tour de poivre. Laisse reposer au moins 15 min à température ambiante.", 900, ["0:soja", "0:maizena", "0:huile neutre", "poivre"]],
      ["Sauce", "Dans un bol, fouette le bouillon, la sauce d'huître, la sauce soja, le sucre, l'huile de sésame et la maïzena.", ["bouillon", "huitre", "1:soja", "sucre", "1:sesame", "1:maizena"]],
      ["Brocoli", "Détache les fleurettes et coupe-les en 2 ou 4 selon leur taille. Pèle le pied et coupe-le en rondelles fines.", ["brocoli"]],
      ["Aromates", "Hache l'ail et le gingembre. Émince le blanc des oignons verts, coupe le vert en tronçons pour le dressage.", ["gousse", "gingembre", "oignon vert"]]]],
    ["Brocoli et nouilles", [
      ["Blanchir", "Porte une grande casserole d'eau à ébullition, sans sel. Plonge le brocoli 4 min, puis sors-le avec une écumoire et égoutte-le bien. Garde l'eau.", 240, ["brocoli"]],
      ["Nouilles", "Fais cuire les nouilles dans la même eau, selon le temps indiqué sur le paquet. Garde un verre d'eau de cuisson, égoutte et mélange les nouilles avec l'huile de sésame pour qu'elles ne collent pas.", ["nouilles", "3:huile de sesame"]]]],
    ["Au wok", [
      ["Saisir le bœuf", "Chauffe le wok à feu vif jusqu'à ce qu'il fume, avec la moitié de l'huile neutre. Saisis la moitié de la viande en une couche : 1 min sans toucher, puis 30 s en remuant. Réserve et recommence avec le reste.", 90, ["3:huile neutre"]],
      ["Aromates", "Baisse à feu moyen-vif. Fais revenir l'ail, le gingembre et le blanc des oignons verts 30 s, sans les laisser brûler (ajoute un filet d'huile si le wok est sec)."],
      ["Brocoli", "Ajoute le brocoli et fais-le sauter 2 min.", 120],
      ["Sauce", "Remélange la sauce (la maïzena tombe au fond), verse-la et laisse frémir 1 min en remuant, jusqu'à ce qu'elle nappe la cuillère.", 60],
      ["Assembler", "Remets le bœuf et son jus, puis les nouilles. Mélange 1 min sur le feu pour bien les enrober. Si c'est trop épais, détends avec un peu d'eau de cuisson."],
      ["Servir", "Parsème de graines de sésame et du vert des oignons verts. Sers tout de suite.", ["graines"]]]]
  ],
  astuces: [
    "Ce qui change par rapport à la recette d'origine (Jow), d'après les avis : bœuf passé de 400 à 600 g, brocoli de 500 à 700 g, beaucoup plus de sauce pour enrober les nouilles, deux fois moins de maïzena par portion de sauce (elle rendait le plat gluant), eau du brocoli non salée (c'était trop salé), brocoli cuit plus longtemps (4 min + 2 min au wok au lieu de 2 min), huile neutre au lieu d'huile d'olive pour saisir, gingembre et oignons verts en plus.",
    "Basse-côte : ça marche très bien, à condition de la trancher très finement contre les fibres et de bien la faire mariner. Elle est un peu plus grasse que la bavette.",
    "Par fournées : 300 g de viande à la fois maximum. Trop d'un coup, le wok refroidit et la viande bout au lieu de saisir.",
    "Sel : la sauce d'huître et la sauce soja sont déjà salées. Goûte avant d'ajouter quoi que ce soit.",
    "Pour relever : un piment oiseau émincé ou une pincée de piment séché avec l'ail.",
    "Brocoli plus ferme : 3 min dans l'eau au lieu de 4."
  ],
  source: "D'après la recette Jow « Bœuf au brocoli », adaptée avec les avis.",
  avec: []
},
{
  id: "poulet-general-tao", titre: "Poulet du général Tao",
  sous: "Hauts de cuisse croustillants, sauce gingembre, ail et piment",
  cat: "Plats", cuisine: "Asie", tags: ["poulet", "viande", "friture", "friteuse", "épicé", "riz", "wok"],
  img: "img/IMG_2278.webp", pdf: "fiches/poulet_du_general_tao.pdf",
  portions: { n: 4, u: "parts" }, total: 40,
  temps: [["20 min", "Préparation"], ["3-4 + 1-2 min", "Friture"], ["15 min + repos", "Riz"]],
  nutri: [955, 51, 31, 112, 2], nutriNote: "Par part, riz compris. Estimation indicative, en comptant env. 60 g d'huile de friture absorbée au total. Sans le riz : env. 635 kcal.",
  ingr: [
    ["Poulet croustillant", ["{800 g} de hauts de cuisse de poulet désossés, sans peau", "{60 g} de farine + {60 g} de maïzena", "{5 g} de sel fin ({1 c. à café})", "{1 c. à café} de poudre d'ail", "{1 c. à café} de poudre d'oignon", "{#1 gros œuf|gros œufs} battu{|s} (facultatif)", "Huile neutre pour friture"]],
    ["Sauce", ["{15 g} de gingembre frais (env. {2.5 cm})", "{2 gousse|gousses} d'ail", "{2 petit piment oiseau|petits piments oiseau}", "{15 ml} d'huile de sésame grillé ({1 c. à soupe})", "{135 ml} de sauce soja ({9 c. à soupe})", "{70 ml} de vinaigre de riz (env. {4.5 c. à soupe})", "{70 g} de sucre (env. {4.5 c. à soupe})", "{110 ml} d'eau (ou de bouillon de poulet)", "Liaison : {1.5 c. à soupe} de maïzena + {45 ml} d'eau froide"]],
    ["Riz et finition", ["{360 g} de riz jasmin, {720 ml} d'eau, {2 g} de sel", "{3 oignon vert|oignons verts}", "{15-20 g} de graines de sésame grillées"]]
  ],
  etapes: [
    ["Mise en place", [
      ["Riz", "Rince le riz, puis mets-le avec l'eau et le sel. Porte à ébullition, couvre et laisse cuire 12 à 15 min à feu doux. Laisse reposer 5 à 10 min hors du feu avant d'égrainer.", 900, ["riz jasmin"]],
      ["Aromates", "Hache finement le gingembre et l'ail, émince les piments. Coupe les oignons verts en biseaux et garde-en une poignée pour le dressage.", ["gingembre", "gousse", "piment", "oignon vert"]],
      ["Sauce", "Dans un bol, mélange la sauce soja, le vinaigre de riz, le sucre et l'eau. Dans un autre, délaye la maïzena dans l'eau froide (liaison).", ["soja", "vinaigre", "sucre", "bouillon", "liaison"]]]],
    ["Poulet croustillant", [
      ["Paner", "Coupe le poulet en morceaux réguliers. Mélange farine, maïzena, sel, poudre d'ail et poudre d'oignon. Passe le poulet dans l'œuf battu si tu en mets, puis dans la panure. Secoue l'excédent.", ["hauts de cuisse", "farine", "sel fin", "poudre d'ail", "poudre d'oignon", "oeuf"]],
      ["Friture 1", "Fais frire à 180-190 °C pendant 3 à 4 min, par petites quantités, jusqu'à ce que le poulet soit cuit et légèrement doré. Égoutte.", 210, ["friture"]],
      ["Friture 2", "Monte l'huile à 200 °C et replonge le poulet 1 à 2 min, jusqu'à ce qu'il soit bien doré et très croustillant. Égoutte.", 90]]],
    ["Sauce et enrobage", [
      ["Wok", "Chauffe le wok à feu moyen-vif avec l'huile de sésame. Fais revenir gingembre, ail et piments 30 à 40 s.", ["huile de sesame"]],
      ["Sauce", "Verse le mélange soja/vinaigre/sucre/eau et porte à frémissement. Remélange la liaison, ajoute-la en remuant et laisse épaissir 1 à 2 min, jusqu'à une consistance sirupeuse."],
      ["Enrobage", "Ajoute le poulet frit et enrobe-le bien. Incorpore la plupart des oignons verts et des graines de sésame.", ["graines"]],
      ["Dressage", "Sers tout de suite sur le riz, avec le reste d'oignons verts et de sésame."]]]
  ],
  astuces: ["Double friture : la première cuit le poulet, la seconde le rend croustillant. Tu peux faire la première quelques heures avant (au frigo) et la seconde au moment de servir.", "Petites quantités : trop de poulet d'un coup fait chuter la température de l'huile et la panure boit le gras.", "Sauce trop épaisse : détends-la avec un petit trait d'eau.", "Au dernier moment : enrobe juste avant de servir, sinon la panure ramollit.", "Piquant : 2 piments pour 4 parts, c'est modérément relevé. Un seul pour une version douce."],
  source: "D'après Chef Dumas.",
  avec: []
},
{
  id: "tacos-camaron", titre: "Tacos de camarón",
  sous: "Crevettes marinées et flambées, chou rouge, sauce crémeuse et guacamole",
  cat: "Plats", cuisine: "Mexique", tags: ["crevettes", "flambé", "tacos"],
  img: "img/tacos-camaron.jpg", pdf: "fiches/tacos-camaron.pdf",
  portions: { n: 4, u: "parts", note: "environ {#12 taco|tacos}" }, total: 35,
  temps: [["5 à 20 min", "Marinade"], ["15 min", "Préparation"], ["2 à 4 min", "Cuisson"]],
  nutri: [530, 31, 27, 38, 8], nutriNote: "Par part, sauce crémeuse et guacamole inclus, à titre indicatif.",
  ingr: [
    ["Crevettes et marinade", ["{500 g} de grosses crevettes décortiquées (crues ou déjà cuites)", "{2 citron vert|citrons verts} (jus)", "{2 gousse|gousses} d'ail, hachée{|s}", "{1 c. à café} de paprika fumé", "{0.5 c. à café} de cumin moulu", "{2 c. à soupe} d'huile d'olive", "{0.5 c. à café} de sel", "{3 c. à soupe} de tequila ou de mezcal (flambage)"]],
    ["Sauce crémeuse", ["{4 c. à soupe} de crème fraîche épaisse", "{1 citron vert|citrons verts} (jus)", "{2 c. à soupe} de mayonnaise"]],
    ["Garnitures et dressage", ["{#12 tortilla|tortillas} de maïs (voir fiche dédiée, ou du commerce)", "{2 tasse|tasses} de chou rouge finement émincé (à défaut, oignon rouge finement ciselé)", "{0.25 tasse|tasses} de coriandre fraîche, ciselée", "{1 portion|portions} de guacamole maison (voir fiche dédiée)"]]
  ],
  etapes: [
    ["La marinade", [
      ["Mariner les crevettes", "Mélange les crevettes avec le jus de citron, l'ail, le paprika fumé, le cumin, l'huile et le sel. Couvre et laisse reposer au frais : 15 à 20 min si crevettes crues, 5 à 10 min maximum si déjà cuites (l'acidité les rend caoutchouteuses au-delà).", 900, ["crevettes", "0:citron={2 citron vert|citrons verts} (jus)", "0:gousse", "paprika", "cumin", "olive", "0:de sel"]]]],
    ["La sauce et les garnitures", [
      ["Préparer la sauce crémeuse", "Mélange la crème fraîche, le jus de citron vert et la mayonnaise dans un bol. Sale légèrement et réserve au frais.", ["creme", "1:citron={1 citron vert|citrons verts} (jus)", "mayonnaise"]],
      ["Préparer le chou", "Émince finement le chou rouge (ou l'oignon rouge selon disponibilité). Réserve.", ["chou"]]]],
    ["La cuisson", [
      ["Cuire ou réchauffer les crevettes", "Chauffe une poêle bien chaude avec un filet d'huile, feu vif. Crevettes crues : cuis 1 à 2 min de chaque côté jusqu'à ce qu'elles soient roses et cuites à cœur. Crevettes déjà cuites : 30 à 45 secondes par côté seulement, juste pour réchauffer et légèrement caraméliser, sans plus."],
      ["Flamber", "Retire la poêle du feu. Verse la tequila ou le mezcal, remets sur le feu et incline légèrement la poêle pour enflammer (ou utilise un briquet long). Laisse les flammes s'éteindre naturellement, 10 à 15 secondes. Éloigne hotte, rideaux et cheveux ; ne flambe jamais sous une hotte allumée.", ["tequila"]],
      ["Chauffer les tortillas", "Passe les tortillas 20 à 30 secondes de chaque côté dans une poêle sèche bien chaude, ou directement sur une flamme.", ["tortilla"]],
      ["Dresser", "Garnis chaque tortilla d'une cuillère de guacamole, puis de chou et de crevettes. Arrose généreusement de sauce crémeuse. Ajoute la coriandre par-dessus.", ["guacamole", "coriandre"]]]]
  ],
  astuces: ["Marinade : temps différent selon crevettes crues (15-20 min) ou déjà cuites (5-10 min max).", "Crevettes déjà cuites : ne jamais les recuire comme des crevettes crues, juste les réchauffer 30 à 45 sec par côté.", "Le mezcal apporte une note fumée qui se marie bien avec le paprika ; la tequila blanco reste plus neutre.", "Chou rouge et oignon rouge sont interchangeables selon ce qu'il y a sous la main."],
  avec: ["guacamole", "tortillas", "tacos-arrachera"]
},
{
  id: "tacos-arrachera", titre: "Tacos de arrachera",
  sous: "Bavette marinée grillée, sauce crémeuse et guacamole",
  cat: "Plats", cuisine: "Mexique", tags: ["bœuf", "viande", "tacos", "marinade"],
  img: "img/tacos-arrachera.jpg", pdf: "fiches/tacos-arrachera.pdf",
  portions: { n: 4, u: "parts", note: "environ {#12 taco|tacos}" }, total: 120,
  temps: [["1h30 à 4h", "Marinade"], ["15 min", "Préparation"], ["5 min", "Cuisson"], ["5 min", "Repos viande"]],
  nutri: [780, 42, 50, 40, 7], nutriNote: "Par part, sauce crémeuse et guacamole inclus, à titre indicatif.",
  ingr: [
    ["Viande et marinade", ["{600 g} de bavette d'aloyau", "{3 gousse|gousses} d'ail", "{1 orange|oranges} (jus)", "{1 citron vert|citrons verts} (jus)", "{1 c. à café} de cumin moulu", "{1 c. à café} d'origan", "{3 c. à soupe} d'huile d'olive", "{1 c. à café} de sel, poivre"]],
    ["Sauce crémeuse", ["{4 c. à soupe} de crème fraîche épaisse", "{1 citron vert|citrons verts} (jus)", "{2 c. à soupe} de mayonnaise"]],
    ["Garnitures et dressage", ["{#12 tortilla|tortillas} de maïs (voir fiche dédiée, ou du commerce)", "{1 oignon blanc|oignons blancs}, ciselé{|s}", "{0.5 bouquet|bouquets} de coriandre fraîche", "{2 citron vert|citrons verts}, en quartiers", "{#4 radis|radis}, émincés", "{1 portion|portions} de guacamole maison (voir fiche dédiée)"]]
  ],
  etapes: [
    ["La marinade", [
      ["Préparer la marinade", "Mélange l'ail, le jus d'orange, le jus de citron vert, le cumin, l'origan, l'huile d'olive, le sel et le poivre dans un plat.", ["gousse", "orange={1 orange|oranges} (jus)", "0:citron={1 citron vert|citrons verts} (jus)", "cumin", "origan", "olive", "0:de sel"]],
      ["Mariner la viande", "Plonge la bavette dans la marinade, enrobe bien des deux côtés. Couvre et laisse reposer au frais 1h30 minimum, 4h maximum (au-delà, l'acidité commence à cuire la viande et la texture devient pâteuse).", 5400, ["bavette"]]]],
    ["La sauce et le dressage", [
      ["Préparer la sauce crémeuse", "Mélange la crème fraîche, le jus de citron vert et la mayonnaise dans un bol. Sale légèrement et réserve au frais.", ["creme", "1:citron={1 citron vert|citrons verts} (jus)", "mayonnaise"]],
      ["Sortir la viande", "Sors la bavette du frigo 20 à 30 min avant cuisson pour qu'elle revienne à température ambiante.", 1500]]],
    ["La cuisson", [
      ["Griller la viande", "Chauffe une poêle en fonte ou un grill à feu très vif, jusqu'à ce qu'il fume légèrement. Saisis la bavette 2 à 3 min de chaque côté pour une cuisson saignante à point.", 150],
      ["Laisser reposer", "Sors la viande de la poêle, couvre de papier alu et laisse reposer 5 min avant de trancher.", 300],
      ["Trancher", "Coupe la bavette en fines lamelles, toujours perpendiculairement aux fibres de la viande (essentiel pour la tendreté), puis en lanières pour le taco."],
      ["Chauffer les tortillas", "Passe les tortillas 20 à 30 secondes de chaque côté dans une poêle sèche bien chaude, ou directement sur une flamme.", ["tortilla"]],
      ["Dresser", "Garnis chaque tortilla d'une cuillère de guacamole, puis de viande. Arrose de sauce crémeuse, parsème d'oignon et de coriandre. Ajoute les radis si désiré. Sers avec les citrons verts pour arroser au moment de manger.", ["guacamole", "oignon blanc", "coriandre", "radis", "quartiers"]]]]
  ],
  astuces: ["La sauce crémeuse est la même que celle des tacos camarón, elle fonctionne tout aussi bien sur la bavette.", "Le guacamole se prépare peu avant le service pour éviter qu'il ne brunisse (voir fiche dédiée).", "Trancher perpendiculairement aux fibres est le geste le plus important pour la tendreté de la bavette.", "Marinade trop longue (au-delà de 4h) : l'acidité du citron et de l'orange rend la texture pâteuse."],
  avec: ["guacamole", "tortillas", "tacos-camaron"]
},
{
  id: "guacamole", titre: "Guacamole maison",
  sous: "Simple et frais, à préparer minute",
  cat: "Apéro", cuisine: "Mexique", tags: ["avocat", "végé", "sans cuisson", "rapide"],
  img: "img/guacamole.jpg", pdf: "fiches/guacamole.pdf",
  portions: { n: 4, u: "parts", note: "environ {300 g}" }, total: 10,
  temps: [["10 min", "Préparation"]],
  nutri: [150, 2, 14, 8, 6], nutriNote: "Par part, à titre indicatif.",
  ingr: [
    ["Guacamole", ["{#3 avocat bien mûr|avocats bien mûrs}", "{1 citron vert|citrons verts} (jus)", "{0.5 oignon rouge|oignons rouges}, très finement ciselé{|s}", "{1 tomate|tomates}, épépinée{|s} et coupée{|s} en petits dés", "{2 c. à soupe} de coriandre fraîche, ciselée", "{1 gousse|gousses} d'ail, hachée{|s} finement (optionnel)", "{0.5 piment jalapeño frais|piments jalapeños frais}, épépiné{|s} et haché{|s} (optionnel)", "{0.5 c. à café} de sel, {1 pincée|pincées} de poivre"]]
  ],
  etapes: [
    ["", [
      ["Préparer les avocats", "Coupe les avocats en deux, retire les noyaux (garde-en un), récupère la chair à la cuillère dans un saladier.", ["avocat"]],
      ["Écraser", "Écrase grossièrement les avocats à la fourchette, en gardant un peu de texture (évite une purée trop lisse)."],
      ["Assembler", "Ajoute le jus de citron, l'oignon rouge, la tomate, la coriandre, l'ail et le piment. Mélange délicatement.", ["citron={1 citron vert|citrons verts} (jus)", "oignon", "tomate", "coriandre", "gousse", "piment"]],
      ["Assaisonner", "Assaisonne avec le sel et le poivre. Goûte et ajuste (sel, citron, piment selon le goût).", ["de sel"]]]]
  ],
  astuces: ["À préparer peu avant le service pour éviter l'oxydation.", "Pour patienter : filme au contact directement sur la surface (le film doit toucher le guacamole, pas d'air) et garde un noyau dedans, ça limite le brunissement.", "Goûte et ajuste le sel et le citron en dernier, selon le goût."],
  avec: ["tacos-arrachera", "tacos-camaron"]
},
{
  id: "tortillas", titre: "Tortillas de maïs maison",
  sous: "À base de masa harina, sans levure ni œuf",
  cat: "Bases", cuisine: "Mexique", tags: ["maïs", "végé", "fait maison", "pâte"],
  img: "img/tortillas.jpg", pdf: "fiches/tortillas.pdf",
  portions: { n: 12, u: "tortillas" }, total: 35,
  temps: [["15 min", "Repos pâte"], ["15 min", "Préparation"], ["1 à 1,5 min", "Cuisson / tortilla"]],
  nutri: [75, 2, 1, 15, 1.5], nutriNote: "Par tortilla, à titre indicatif.",
  ingr: [
    ["Pâte", ["{250 g} de masa harina (farine de maïs nixtamalisée)", "{300 ml} d'eau tiède", "{0.5 c. à café} de sel"]]
  ],
  etapes: [
    ["", [
      ["Mélanger la pâte", "Dans un saladier, mélange la masa harina et le sel. Ajoute l'eau petit à petit en mélangeant à la main ou à la cuillère.", ["masa", "eau", "sel"]],
      ["Pétrir", "Pétris 1 à 2 min jusqu'à obtenir une pâte souple, non collante, qui se tient comme de la pâte à modeler. Si trop sèche, ajoute un peu d'eau ; si trop collante, un peu de masa harina."],
      ["Laisser reposer", "Couvre la pâte d'un torchon humide ou de film plastique et laisse reposer 15 min, cela facilite l'étape suivante.", 900],
      ["Diviser en boules", "Divise la pâte en {#12 boule égale|boules égales} (environ la taille d'une balle de golf). Garde sous un torchon humide pendant le façonnage pour éviter qu'elles ne sèchent."],
      ["Aplatir", "Place une boule entre deux feuilles de papier sulfurisé ou de film plastique. Aplatis à la presse à tortillas ou au rouleau à pâtisserie jusqu'à un disque fin d'environ 2 à 3 mm."],
      ["Cuire", "Chauffe une poêle ou un comal à feu moyen-vif, sans matière grasse. Cuis chaque tortilla 30 à 45 secondes du premier côté, jusqu'à ce que des petites taches dorées apparaissent, puis retourne et cuis 45 à 60 secondes de l'autre côté. Elle doit légèrement gonfler par endroits."],
      ["Réserver au chaud", "Empile les tortillas cuites dans un torchon propre ou une tortillera pour les garder souples et chaudes jusqu'au service."]]]
  ],
  astuces: ["La masa harina se trouve en épicerie latino-américaine, magasin bio bien fourni, ou en ligne (marques Maseca ou Minsa). Ne pas confondre avec la maïzena ou la polenta, qui ne fonctionnent pas pour les tortillas.", "Sans presse à tortillas : un rouleau à pâtisserie entre deux feuilles de papier sulfurisé fonctionne bien.", "Garde la pâte et les boules sous un torchon humide en permanence pendant le façonnage, elles sèchent vite.", "Les tortillas se congèlent bien, séparées par du papier sulfurisé entre chacune."],
  avec: ["tacos-camaron", "tacos-arrachera"]
},
{
  id: "curry-vert", titre: "Curry vert de crevettes",
  sous: "Version relevée, avec poivron et courgette",
  cat: "Plats", cuisine: "Asie", tags: ["crevettes", "coco", "épicé", "riz"],
  img: "img/curry-vert.jpg", pdf: "fiches/curry-vert.pdf",
  portions: { n: 4, u: "parts", note: "avec du riz basmati" }, total: 35,
  temps: [["35 min", "Préparation"]],
  nutri: [675, 33, 30, 68, 4], nutriNote: "Par personne, riz inclus, à titre indicatif.",
  ingr: [
    ["", ["{500 g} de crevettes crues et décortiquées", "{1 oignon|oignons}", "{3 oignon vert|oignons verts}", "{2 gousse|gousses} d'ail", "{1 morceau|morceaux} de gingembre frais (environ 2 cm)", "{1 c. à soupe} de citronnelle hachée surgelée", "{0.5 c. à café} de zeste de combava (facultatif)", "{1 poivron|poivrons} (rouge de préférence)", "{1 courgette moyenne|courgettes moyennes}", "{1 tomate|tomates}", "{1 c. à soupe} de pâte de curry vert", "{400 ml} de lait de coco ({1 boîte|boîtes})", "{1-2 c. à soupe} de nuoc-mam", "{1 c. à café} de sucre roux", "{3 c. à soupe} d'huile", "{1 bouquet|bouquets} de basilic thaï ou de coriandre", "{280 g} de riz basmati (70 g par personne, cru)", "{0.5 citron vert|citrons verts}", "Poivre"]]
  ],
  etapes: [
    ["", [
      ["Préparer les ingrédients", "Hache finement l'oignon, l'ail et les oignons verts. Râpe le gingembre. Coupe la tomate en morceaux, le poivron et la courgette en bâtonnets ou demi-lunes d'environ 1 cm. Hache la coriandre. Ouvre la boîte de lait de coco sans l'avoir secouée.", ["oignon|", "gousse", "oignon vert", "gingembre", "tomate", "poivron", "courgette", "basilic"]],
      ["Frire la pâte dans la crème de coco", "Dans une casserole, chauffe {1 cuillère à soupe|cuillères à soupe} d'huile et fais dorer les oignons verts, le gingembre et l'ail 1 minute. Ajoute la partie épaisse du dessus de la boîte de lait de coco et la pâte de curry vert. Fais revenir 2 à 3 minutes en remuant, jusqu'à ce que l'huile ressorte.", 150, ["pate de curry", "lait de coco"]],
      ["Préparer la sauce", "Verse le reste du lait de coco. Ajoute la citronnelle (sans la décongeler), le zeste de combava et le sucre. Laisse mijoter doucement 10 minutes. Mets la sauce de côté.", 600, ["citronnelle", "combava", "sucre"]],
      ["Cuire les légumes, puis les crevettes", "Dans une grande poêle, chauffe {2 cuillère à soupe|cuillères à soupe} d'huile. Fais revenir l'oignon et le poivron 3 à 4 minutes. Ajoute la courgette et cuis 2 minutes. Ajoute les crevettes jusqu'à ce qu'elles rosissent (2 à 3 minutes), puis la tomate. Mélange.", ["crevettes"]],
      ["Assembler et assaisonner", "Verse la sauce dans la poêle et laisse mijoter 5 minutes à feu doux : la courgette doit rester légèrement croquante. Ajoute {1 cuillère à soupe|cuillères à soupe} de nuoc-mam, goûte, puis rajoutes-en si besoin. Poivre. Hors du feu, ajoute le jus du citron vert.", 300, ["citron vert"]],
      ["Servir", "Sers bien chaud avec le basilic thaï ou la coriandre fraîche, et du riz basmati.", ["riz"]]]]
  ],
  astuces: ["Le nuoc-mam remplace le sel : ajoute-le petit à petit en goûtant.", "Ne secoue pas la boîte de lait de coco, la crème épaisse doit rester au-dessus.", "Si la sauce est trop liquide, laisse réduire 2 à 3 minutes à découvert."],
  source: "Inspirée de la recette d'ileauxepices.com, adaptée avec poivron, courgette et assaisonnement thaï.",
  avec: []
},
{
  id: "linguine", titre: "Linguine aux crevettes, mascarpone et citron",
  sous: "Pâtes crémeuses et acidulées, au vin blanc",
  cat: "Plats", cuisine: "Italie", tags: ["crevettes", "pâtes", "citron"],
  img: "img/linguine.jpg", pdf: "fiches/linguine.pdf",
  portions: { n: 4, u: "parts", note: "copieuses" }, total: 30,
  temps: [["15 min", "Préparation"], ["15 min", "Cuisson"], ["5 min", "Crevettes"]],
  nutri: [780, 31, 36, 77, 3], nutriNote: "Par part, pour 300 g de crevettes décortiquées pour 4 parts, à titre indicatif.",
  ingr: [
    ["Pâtes et crevettes", ["{400 g} de linguine (Garofalo conseillées)", "{300 g} de crevettes crues (gambas), décortiquées avec la queue (environ {500 g} entières)", "{1 échalote|échalotes}, finement hachée{|s}", "{40 g} de beurre + 1 filet d'huile", "{25 cl} de vin blanc sec"]],
    ["Mascarpone et citron", ["{240 g} de mascarpone, en deux fois : {130 g} pour le bol, {110 g} pour la sauce", "{1.5 gros citron jaune|gros citrons jaunes} non traité{|s} (le double s'ils sont petits) : jus et zeste"]],
    ["Finition", ["Quelques feuilles de persil plat", "Sel, poivre"]]
  ],
  etapes: [
    ["", [
      ["Crevettes", "Retire la queue (et la tête ou la carapace s'il y en a) en gardant les queues, enlève la veine noire. Coupe peu : petites crevettes entières, grosses gambas en 2 ou 3 morceaux. Sèche-les bien au papier absorbant. Possible jusqu'à 30 min avant, couvert au frigo.", ["crevettes crues"]],
      ["Pâtes", "Porte une grande casserole d'eau à ébullition, sale bien (environ 10 g par litre), puis cuis les linguine selon le temps indiqué sur le paquet, en remuant de temps en temps. Lance le beurre aux queues quand il reste environ 10 min.", ["linguine"]],
      ["Mascarpone citronné", "Dans un grand saladier, mélange {130 g} de mascarpone avec le jus du citron et les 2/3 du zeste, une pincée de sel et du poivre. Détends avec {2 c. à soupe} d'eau de cuisson pour obtenir une crème lisse.", ["citron={1.5 gros citron jaune|gros citrons jaunes} (jus et zeste)"]]]],
    ["Sauce et assemblage", [
      ["Saisir les crevettes", "Dans une sauteuse à feu vif (10-11 sur 14, sans boost), fais chauffer {20 g} de beurre avec un filet d'huile. Fais revenir les queues 2 à 3 min en les écrasant à la spatule, puis sors-les à l'écumoire. Ajoute les crevettes sans les tasser, sale et poivre bien, et cuis 1 min 30 à 2 min sans y toucher la première minute : retire-les dans une assiette dès qu'elles sont roses et presque opaques, le cœur encore un peu translucide."],
      ["Sauce", "Baisse à feu moyen (6-7), ajoute les {20 g} de beurre restants et l'échalote, laisse-la colorer. Verse le vin blanc, gratte les sucs au fond et laisse réduire de moitié (environ 2 min). Baisse le feu, ajoute les {110 g} de mascarpone restants, puis remets les crevettes 30 s, juste pour les réchauffer. Coupe le feu, sale, goûte, poivre et ajoute le persil haché.", ["echalote", "vin blanc", "persil"]],
      ["Assembler", "Égoutte les pâtes en gardant une tasse d'eau de cuisson. Verse-les aussitôt dans le saladier et mélange vivement en ajoutant l'eau petit à petit, jusqu'à ce que les pâtes soient nappées et brillantes. Ajoute les crevettes et leur sauce, le reste du zeste, goûte et ajuste le sel si besoin. Sers tout de suite bien chaud."]]]
  ],
  astuces: ["Pâtes et crevettes se cuisent au dernier moment, juste avant de servir.", "Crevettes saisies seules puis réservées : elles dorent et restent tendres au lieu de devenir caoutchouteuses.", "Le mascarpone est très doux et absorbe le sel : sale à chaque étape (eau, crème citronnée, crevettes, sauce) et goûte avant de servir.", "Agrumes : orange, clémentine ou pomelo rose, à la place du citron ou en mélange.", "Version de fête : homard ou langoustines à la place des crevettes."],
  source: "Recette d'après Un déjeuner de soleil (undejeunerdesoleil.com). Ajustements : crevettes séchées et saisies seules en premier dans un beurre aux queues, échalote cuite ensuite dans leurs sucs, vin réduit de moitié, mascarpone détendu à l'eau de cuisson, zeste en partie gardé pour la finition.",
  avec: []
},
{
  id: "lasagnes", titre: "Lasagnes bolognaise à la pancetta",
  sous: "Ragù mijoté, béchamel à la muscade et parmesan",
  cat: "Plats", cuisine: "Italie", tags: ["bœuf", "viande", "four", "mijoté", "pâtes"],
  img: "img/lasagnes.jpg", pdf: "fiches/lasagnes.pdf",
  portions: { n: 6, u: "parts" }, total: 130,
  temps: [["30 min", "Préparation"], ["30 min", "Mijotage"], ["35 min", "Four"], ["15 min", "Repos"]],
  nutri: [695, 37, 36, 53, 3], nutriNote: "Par part, à titre indicatif.",
  ingr: [
    ["Pour le ragù", ["{300 g} de bœuf haché", "{150 g} de chair à saucisse", "{100 g} de pancetta en tranches fines", "{1 oignon|oignons}", "{2 carotte|carottes}", "{1 branche|branches} de céleri", "{2 c. à soupe} de concentré de tomate", "{15 cl} de vin rouge", "{400 ml} de sauce tomate toute faite", "{20 cl} de lait", "{#2 feuille|feuilles} de laurier", "{#1 carré|carrés} de chocolat noir 70 % (optionnel)", "{#1 croûte|croûtes} de parmesan propre{|s} (optionnel)"]],
    ["Pour la béchamel", ["{70 cl} de lait", "{50 g} de beurre", "{50 g} de farine", "{1 belle pincée|belles pincées} de noix de muscade", "{30 g} de parmesan râpé, poivre"]],
    ["Pour le montage", ["{250 g} de feuilles de lasagnes sèches", "{100 g} de parmesan râpé", "{20 cl} de lait (versé dans le plat)"]]
  ],
  etapes: [
    ["Le ragù", [
      ["Préparer", "Préchauffe le four à 180 °C en chaleur tournante. Hache finement l'oignon, les carottes et le céleri. Coupe la pancetta en petits morceaux avec des ciseaux.", ["0:oignon", "carotte", "celeri", "pancetta"]],
      ["Saisir les viandes (15 min)", "Dans une grande cocotte, fais revenir la pancetta à sec 4 min, elle rend sa graisse. Ajoute le bœuf et la chair à saucisse en plusieurs fois pour bien les colorer, puis réserve.", ["boeuf hache", "chair a saucisse"]],
      ["Faire fondre les légumes (8 min)", "Dans la graisse de la cocotte (retires-en une partie s'il y en a beaucoup), fais revenir doucement oignon, carottes et céleri jusqu'à ce qu'ils soient fondants. Pas de sel.", 480],
      ["Déglacer (6 min)", "Remets les viandes, ajoute le concentré de tomate et mélange 2 min. Verse le vin et laisse-le réduire presque à sec.", ["concentre", "vin rouge"]],
      ["Mijoter (30 min)", "Ajoute la sauce tomate, {20 cl} de lait, le laurier, la croûte de parmesan et le chocolat. Poivre. Mijote sans couvercle, à feu moyen-doux, en remuant régulièrement.", 1800, ["sauce tomate", "laurier", "croute", "chocolat"]],
      ["Finaliser", "Retire le laurier et la croûte. Goûte et sale seulement si nécessaire. Si le ragù est trop liquide, laisse-le 5 à 10 min de plus à feu vif en remuant."]]],
    ["La béchamel (pendant le mijotage)", [
      ["Béchamel (10 min)", "Fais fondre le beurre, ajoute la farine et mélange 1 min. Verse les {70 cl} de lait petit à petit en fouettant, jusqu'à épaississement. Ajoute la muscade, le poivre et {30 g} de parmesan.", ["1:beurre", "1:farine", "muscade"]]]],
    ["Montage et cuisson", [
      ["Monter", "Dans un grand plat à gratin, étale une fine couche de ragù, puis une couche de lasagnes, du ragù, de la béchamel et un peu de parmesan. Répète jusqu'à épuisement, en finissant par des pâtes entièrement recouvertes de béchamel et le reste du parmesan.", ["feuilles de lasagnes", "2:parmesan"]],
      ["Enfourner (35 min)", "Verse délicatement {20 cl} de lait directement dans le plat, sur le côté. Cuis à 180 °C en chaleur tournante.", 2100],
      ["Laisser reposer (15 min)", "Laisse reposer avant de couper et servir.", 900]]]
  ],
  astuces: ["Ne sale qu'à la fin : la sauce du commerce, la pancetta et le parmesan sont déjà salés.", "Un mijotage de 30 min donne un ragù moins rond qu'avec 3 h. Avec 1 h 15, la différence se sent nettement.", "Le lait versé dans le plat à la fin garde les pâtes moelleuses."],
  avec: []
},
{
  id: "accras", titre: "Accras de morue",
  sous: "Beignets antillais, thym, ciboulette et piment",
  cat: "Apéro", cuisine: "Antilles", tags: ["poisson", "morue", "friture", "friteuse"],
  img: "img/accras.jpg", pdf: "fiches/accras.pdf",
  portions: { n: 4, u: "parts", note: "environ {#26 accra|accras}" }, total: 45,
  temps: [["24 h si salée", "Dessalage"], ["20 min", "Préparation"], ["3 à 4 min", "Friture"], ["{#4-5}", "Fournées"]],
  nutri: [400, 18, 14, 48, 2], nutriNote: "Par part (environ 50 g d'huile absorbée pour 4 parts), à titre indicatif.",
  avant: "Le dessalage. Morue déjà dessalée (ou vendue prête à cuire) : rien à faire. Morue salée : compte environ {200-250 g} de morue salée, à faire dessaler 24 h au frais dans de l'eau froide, en changeant l'eau 3 à 4 fois. Goûte un petit morceau avant de l'utiliser.",
  ingr: [
    ["Pour la pâte", ["{250 g} de farine de blé, tamisée", "{10-20 cl} d'eau ({0.5-1 verre|verres}), à ajuster", "{250 g} de morue dessalée (ou salée, à dessaler)", "{#3 brin|brins} de ciboulette (ou cives)", "{2 gousse|gousses} d'ail", "{1 c. à café} de thym", "{1 pointe|pointes} de piment", "Poivre, sel (très peu, voir conseils)"]],
    ["Pour la friture", ["Huile de friture (friteuse)", "Papier absorbant blanc"]]
  ],
  etapes: [
    ["La pâte", [
      ["Préparer la pâte", "Mets la farine tamisée en puits dans un saladier. Ajoute l'eau petit à petit et mélange pour obtenir une pâte pas trop fluide.", ["farine", "eau"]],
      ["Préparer la morue", "Retire la peau et les arêtes, puis émiette la chair.", ["morue"]],
      ["Assembler", "Ajoute la morue dans la pâte avec le thym, l'ail écrasé, la ciboulette ciselée et le piment. Mélange jusqu'à obtenir une pâte relativement lisse. Poivre, et goûte avant de saler.", ["thym", "gousse", "ciboulette", "piment"]]]],
    ["La friture", [
      ["Chauffer l'huile (10 min)", "Préchauffe la friteuse à 180 °C.", 600, ["huile de friture"]],
      ["Former les boules", "Avec une première cuillère à soupe, prélève une cuillerée de pâte. Avec la seconde, arrondis-la en boule et fais-la tomber directement dans l'huile chaude, au ras de la surface pour éviter les projections. Trempe les cuillères dans l'huile de temps en temps pour que la pâte ne colle pas."],
      ["Frire (3 à 4 min par fournée)", "Cuis par 5 ou 6 à la fois, sans surcharger la friteuse. Retourne-les à mi-cuisson : ils sont prêts quand ils sont dorés des deux côtés.", 210],
      ["Égoutter et servir", "Retire-les de la friture et égoutte-les sur du papier absorbant blanc. Sers chaud."]]]
  ],
  astuces: ["Même une morue dessalée garde du sel : goûte la pâte avant d'en rajouter.", "La recette d'origine n'a ni levure ni œuf : les accras sont denses. Pour plus de gonflant, {0.5 sachet|sachets} de levure chimique dans la farine (ajout, pas dans l'original).", "Quantité de morue (250 g pour 4 parts) et température (180 °C) non précisées dans la recette d'origine : j'ai retenu des valeurs courantes.", "Même base de pâte pour d'autres accras : aubergine, carottes, restes de poisson ou de viande."],
  avec: []
},
{
  id: "tartiflette", titre: "Tartiflette savoyarde au Reblochon",
  sous: "Gratin de pommes de terre, lardons fumés, oignons fondants et vin blanc",
  cat: "Plats", cuisine: "France", tags: ["fromage", "pommes de terre", "four", "lardons", "porc", "gratin", "hiver"],
  img: "img/tartiflette.jpg", pdf: "fiches/tartiflette.pdf",
  portions: { n: 4, u: "parts" }, total: 80,
  temps: [["20 min", "Préparation"], ["25 min", "Cuisson à la poêle"], ["25 à 35 min", "Four"], ["8 à 10 min", "Repos"]],
  nutri: [1000, 53, 62, 49, 5], nutriNote: "Par part, avec 1,5 Reblochon, sans beurre à l'ail (avec : env. 1050 kcal), excédent de gras des lardons retiré. Estimation indicative.",
  avant: "Sors les Reblochons du frigo à l'avance : un fromage à température ambiante fond de façon plus homogène.",
  ingr: [
    ["Ingrédients", ["{1 kg} de pommes de terre à chair ferme (Charlotte, rouges ou Yukon Gold), en morceaux de 3 à 4 cm", "{300 g} de lardons fumés ou poitrine fumée, en lardons", "{2 oignon moyen|oignons moyens} émincé{|s}", "{0.5 Reblochon|Reblochons} ({225-250 g}), à fondre dans la poêle", "{1 Reblochon|Reblochons} ({450-500 g}) pour le dessus", "{125 ml} de vin blanc sec", "{30 ml} de beurre à l'ail ({2 c. à soupe}), optionnel", "Poivre noir fraîchement moulu"]]
  ],
  etapes: [
    ["Préparation", [
      ["Préchauffer", "Préchauffe le four à 180 °C. Utilise un plat de 30 × 20 cm."],
      ["Précuire les pommes de terre (10 à 14 min)", "Cuis les pommes de terre dans l'eau, départ à froid, jusqu'à ce qu'elles soient tendres mais fermes : un couteau doit rentrer facilement sans qu'elles s'écrasent. Égoutte.", 720, ["pommes de terre"]],
      ["Dorer les lardons (8 à 10 min)", "Cuis les lardons dans une poêle froide à feu moyen jusqu'à ce qu'ils soient dorés. Retire l'excédent de gras si nécessaire (garde {2-3 c. à soupe}).", 540, ["lardons"]],
      ["Faire fondre les oignons (6 à 8 min)", "Ajoute les oignons et cuis jusqu'à ce qu'ils soient fondants. Ajoute le beurre à l'ail (optionnel) dans la dernière minute, pour que l'ail ne brûle pas.", 420, ["oignon", "beurre"]],
      ["Déglacer (1 à 2 min)", "Déglace au vin blanc, gratte le fond et laisse réduire. Poivre.", 90, ["vin blanc"]]]],
    ["Montage et cuisson", [
      ["Faire fondre le demi-Reblochon (3 à 4 min)", "Ajoute les pommes de terre dans la poêle avec les lardons et les oignons. Coupe le demi-Reblochon en morceaux, en gardant la croûte, et ajoute-le. Mélange délicatement à feu doux jusqu'à ce que le fromage fonde et enrobe les pommes de terre.", 210, ["fondre"]],
      ["Monter", "Verse le mélange dans le plat."],
      ["Ajouter le Reblochon", "Coupe le Reblochon entier en deux dans l'épaisseur et dépose-le sur le dessus, croûte vers le haut.", ["dessus"]],
      ["Enfourner (25 à 35 min)", "Cuis jusqu'à ce que ce soit bouillonnant et bien fondu.", 1800],
      ["Gratiner (1 à 2 min, optionnel)", "Passe sous le gril pour dorer le dessus, en surveillant de près.", 90],
      ["Laisser reposer (8 à 10 min)", "Laisse reposer avant de servir : le fromage se raffermit et les parts se coupent proprement.", 540]]]
  ],
  astuces: [
    "Pas besoin de sel la plupart du temps : lardons fumés et Reblochon salent déjà le plat. Le poivre suffit.",
    "Prends des pommes de terre à chair ferme : les farineuses deviennent molles et tournent en purée. Charlotte idéale ; rouges, Yukon Gold ou grenaille conviennent aussi.",
    "Pommes de terre encore fermes après cuisson : elles n'étaient pas assez précuites, ou les morceaux étaient trop gros.",
    "Tartiflette grasse : trop de graisse de lardons laissée dans la poêle. Retire l'excédent après coloration et garde juste ce qu'il faut pour les oignons.",
    "Taille du plat : trop petit et profond, il chauffe moins vite à cœur ; trop large, la tartiflette dessèche plus vite.",
    "Remplacer le Reblochon : raclette (fonte excellente), brie (très fondant) ou camembert (plus de caractère).",
    "Remplacer le porc fumé : pancetta (moins fumée) ou jambon (plus maigre : ajoute un peu de beurre ou d'huile pour les oignons).",
    "Sans vin blanc : un petit fond de bouillon (moins d'acidité), ou un trait d'eau avec très peu de vinaigre doux.",
    "À l'avance : prépare tout jusqu'au demi-Reblochon fondu, monte le plat et réfrigère. Cuis juste avant de servir, en ajoutant quelques minutes.",
    "Réchauffer sans assécher : couvre de papier aluminium et réchauffe à 160 °C. Un petit trait de crème sur les bords aide beaucoup.",
    "À servir avec une salade verte vinaigrette ou une salade César."
  ],
  source: "D'après Chef Dumas (micheldumas.com).",
  avec: []
}
];
