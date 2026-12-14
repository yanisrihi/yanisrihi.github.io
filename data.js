/* =====================================================================
   CONTENU DU SITE
   C'est le seul fichier à modifier pour mettre le site à jour.

   - Pour ajouter une contribution : copier un bloc { ... } de la liste
     "contributions", le coller en haut de la liste et changer les valeurs.
   - date : "AAAA-MM" (ex. "2026-07"), ou "AAAA" si le mois n'est pas connu.
   - type : "article", "media", "chapter", "review", "dataset", "report" ou "study".
   - lang : "EN" ou "FR".
   - img : image dans le dossier img/ (une version bleutée du même nom doit
     exister dans img/duo/). Sans image, une couverture est dessinée automatiquement.
   - status : facultatif, ex. "Forthcoming" pour un texte à paraître.
   - Les contributions mises de côté sont rangées tout en bas, dans "onHold" :
     elles ne s'affichent pas. Pour en publier une, la déplacer dans "contributions".
   ===================================================================== */

window.SITE = {

  profile: {
    name: "Yanis Rihi",
    role: "PhD candidate in the political economy of development",
    role2: "Temporary Teaching and Research Fellow (ATER)",
    place: "Université Paris-Saclay · UMI SOURCE (IRD, UVSQ)",
    pitch: "My research focuses on the conditions under which just transitions towards decarbonised economies can be achieved, particularly in countries of the Global South. It examines the role of asymmetrical relations between the Global North and South, as well as of international financial, institutional, political and epistemic architectures, in the definition and implementation of these transitions.",
    email: "yanis.rihi@universite-paris-saclay.fr",
    portrait: "img/portrait.jpg",
    avatar: "img/avatar.jpg",
    cv: "CV_RIHI_Yanis_EN.pdf"
  },

  links: [
    { name: "Google Scholar", note: "Citations and publications", url: "https://scholar.google.com/citations?user=pZy-GIkAAAAJ&hl=fr", logo: "img/logo-scholar.png" },
    { name: "HAL", note: "Open-access archive", url: "https://cv.hal.science/yanis-rihi", logo: "img/logo-hal.png" },
    { name: "LinkedIn", note: "News and updates", url: "http://www.linkedin.com/in/yanis-rihi-437b80308", logo: "img/logo-linkedin.png" },
    { name: "Substack", note: "Essays and notes", url: "https://substack.com/@yanisrihi", logo: "img/logo-substack.png" }
  ],

  // Nom des rubriques (singulier, pluriel), dans l'ordre d'affichage
  types: {
    article: ["Journal article", "Journal articles"],
    media:   ["Media", "Media"],
    chapter: ["Book chapter", "Book chapters"],
    review:  ["Book review", "Book reviews"],
    dataset: ["Dataset", "Datasets"],
    report:  ["Report", "Reports"],
    study:   ["Working paper", "Working papers"]
  },

  /* ------------------------------------------------------------------
     CONTRIBUTIONS (affichées)
     ------------------------------------------------------------------ */
  contributions: [

    {
      id: "decarbonization-agenda-global-south",
      type: "media", lang: "EN", date: "2027-01", status: "Forthcoming",
      title: "How the global decarbonization agenda could disadvantage the Global South",
      authors: "Yanis Rihi",
      venue: "Transforming Society",
      venueUrl: "https://www.transformingsociety.co.uk/",
      img: null,
      intro: "This piece brings my commentary in Global Political Economy to a broader audience. It looks beyond the mines that supply the energy transition to what happens once solar parks, wind farms, dams and green hydrogen plants are built, and to the communities that live alongside them. It will be published on Transforming Society in January 2027.",
      abstractLabel: "Summary",
      abstract: "Vast solar parks, wind farms, hydroelectric dams and green hydrogen facilities are reshaping landscapes across Africa and the Global South. They symbolise clean energy and socio-economic opportunity, yet the realities behind them are more complex, particularly for local communities, ecosystems and land use. Drawing on recent research and on cases such as German-backed green hydrogen projects in Namibia, this piece shows how large-scale renewable projects can reorganise control over land and water, offer limited local benefits and reproduce older patterns of dependency. Renewable energy is essential to mitigating the climate crisis, but speed alone cannot guarantee a just transition. Before rushing ahead, we must ask: who decides, who benefits, and who bears the costs?",
      links: [
        { label: "Visit Transforming Society", url: "https://www.transformingsociety.co.uk/" },
        { label: "Read the research behind it", url: "#p-energy-transitions-fractured-world" }
      ],
      tags: ["Energy transitions", "Africa", "Renewable energy", "Green hydrogen", "Just transitions"]
    },

    {
      id: "energy-transitions-fractured-world",
      featured: true,
      type: "article", lang: "EN", date: "2026-11",
      title: "Energy transitions in a fractured world: unpacking the political economy of renewable energy deployment in the Global South",
      authors: "Yanis Rihi",
      venue: "Global Political Economy",
      venueUrl: "https://bristoluniversitypressdigital.com/view/journals/gpe/aop/article-10.1332-26352257Y2026D000000070/article-10.1332-26352257Y2026D000000070.xml?tab_body=abstract",
      img: "img/photo/energy-transitions-fractured-world.jpg",
      intro: "Published on 12 November 2026 in Global Political Economy, this commentary argues that renewable infrastructure itself, and not only the mines that supply it, has become a site where asymmetries between the Global North and South are reproduced, negotiated and contested. It calls for a new interdisciplinary field on the political economy of renewables.",
      keyMessages: [
        "The commentary shifts critical focus from mineral extraction to renewable infrastructure.",
        "Renewable energy deployment in the Global South can deepen power asymmetries between the Global North and South.",
        "Mega-projects can dispossess marginalised communities of land and water, creating sacrifice zones.",
        "It calls for a new interdisciplinary field on the political economy of renewables."
      ],
      abstractLabel: "Abstract",
      abstract: "As climate action intensifies, renewable energy deployment is increasingly framed as a predominantly technical response to decarbonisation. This commentary argues that, in the Global South, such deployment often reproduces historical patterns of subordination, financial dependence, and ecological degradation. While extensive research has examined upstream extractive dynamics in critical mineral supply chains, far less attention has been paid to the downstream processes of infrastructure implementation: who decides, who benefits, and who bears the costs. Our central contribution is to shift attention from extractive frontiers to renewable infrastructure itself as a site where global asymmetries and injustices are reproduced, negotiated, and contested – singularly in contexts marked by energy precarity, asymmetrical governance, and international partnerships structured by uneven power relations. The rapid rise of green hydrogen exemplifies these dynamics. Promoted as a win-win solution and a vector for sustainable development, it often entrenches extractive logics and spatial injustice. On this basis, the commentary makes a twofold call: to broaden energy transition studies by situating them in the lived realities of the Global South, and to rethink just energy transitions as contested political projects rather than as narrowly technocratic frameworks. It therefore outlines an interdisciplinary research agenda examining renewable energy development through the interconnected lenses of power, territoriality, governance, finance, and justice, thereby laying the groundwork for an emerging field of research that critically confronts what recent literature terms “green colonialism”.",
      links: [
        { label: "Read on the journal's website", url: "https://bristoluniversitypressdigital.com/view/journals/gpe/aop/article-10.1332-26352257Y2026D000000070/article-10.1332-26352257Y2026D000000070.xml?tab_body=abstract" },
        { label: "Open-access version (HAL)", url: "https://hal.science/hal-05512535" }
      ],
      tags: ["Energy transitions", "Renewable energy deployment", "Global South", "Political economy", "Green colonialism"]
    },

    {
      id: "neoliberal-green-colonialism",
      type: "study", lang: "EN", date: "2026-11", status: "Under review",
      title: "Neoliberal green colonialism at work: de-risking, renewable megaprojects and the limits of just energy transitions in the Global South",
      authors: "Yanis Rihi",
      venue: "Working paper (HAL)",
      venueUrl: null,
      img: "img/photo/neoliberal-green-colonialism.jpg",
      intro: "This working paper, currently under review in a journal, extends my research on the international political economy of decarbonisation. It asks how the financing of renewable megaprojects in Africa shapes the territorial injustices that host communities increasingly contest, and proposes the notion of neoliberal green colonialism to describe it.",
      abstractLabel: "Abstract",
      abstract: "Renewable megaprojects are considered central to just energy transitions in the global South, yet how their financing shapes the territorial injustices that host communities increasingly contest remains undertheorized. To address this gap, this article brings scholarship on green colonialism into dialogue with recent work on derisking and financial subordination, describing a configuration it terms neoliberal green colonialism, resting on three cumulative conditions: the assignment of host territories to a decarbonization agenda defined elsewhere; derisking settlements that shift investment risks onto host states while securing private returns; and control of land and concessions exerted by host-state institutions and elite coalitions. Drawing on selected megaprojects in Africa, it further reveals two core features, green extractivism and green land grabbing, showing how bankability steers the former towards export practices and turns the latter into a state service for transnational investors. Neoliberal green colonialism is co-produced by external pressures and domestic interests, as host states adhere to derisking schemes, reluctantly or strategically, while national elites and foreign capital capture rents the state underwrites \u2013 an interplay likely to entrench a cycle of misrecognition, exclusionary decision-making, uncompensated dispossession, and energy exclusion. Accordingly, the ongoing top-down renewable buildout risks reinforcing historical patterns of extraversion in Southern economies.",
      links: [
        { label: "Read the working paper (HAL)", url: "https://hal.science/hal-05512963" }
      ],
      tags: ["Neoliberal green colonialism", "Derisking", "Renewable energy", "Green extractivism", "Green land grabbing", "Green hydrogen", "Global South", "SDG7"]
    },

    {
      id: "just-transitions-under-pressure",
      featured: true,
      type: "article", lang: "EN", date: "2026-07",
      title: "Just transitions under pressure: from early visions to new proposals and trajectories in the Global South",
      authors: "Yanis Rihi",
      venue: "Environmental Politics",
      venueUrl: "https://doi.org/10.1080/09644016.2026.2710465",
      img: "img/photo/just-transitions-under-pressure.jpg",
      intro: "Published in Environmental Politics in July 2026, this article traces the genealogy of the just transition concept, from its trade-union origins in the Global North to the many ways it is being reinvented today across Africa, Southeast Asia and Latin America.",
      abstractLabel: "Abstract",
      abstract: "Just transition has gained salience in international climate governance, yet its meaning remains mainly defined by institutional and academic frameworks of the Global North. Here, I trace the concept’s genealogy, exploring how its meaning has shifted over time, and examine its too-often underexplored contemporary uses in the Global South. A transregional and multi-scalar analysis of Africa, Southeast Asia and Latin America, drawing on heterogeneous sources, reveals three recurring, overlapping just transition articulations: technocratic policy approaches centred on energy-sector restructuring; grassroots environmental justice mobilisations emphasising human rights and territorial protection; and systemic transformation discourses highlighting the (geo)political-economic constraints shaping multilevel climate policy. They underscore intertwined structural barriers to transformative measures, such as epistemic exclusion, governance asymmetries, climate finance injustices, and growth-oriented economic rationalities. Finally, I highlight how they mirror, differ from, or expand early conceptions from the Global North, thereby advancing a conceptual cartography of just transitions in global climate politics.",
      links: [
        { label: "Open-access version (HAL)", url: "https://shs.hal.science/halshs-05316005" },
        { label: "Read on the journal's website", url: "https://doi.org/10.1080/09644016.2026.2710465" }
      ],
      tags: ["Just transition", "Global South", "Climate finance", "Governance", "Inequality", "Environmental justice"]
    },

    {
      id: "tony-mazzocchi",
      type: "media", lang: "FR", date: "2026-06",
      title: "Tony Mazzocchi, le syndicaliste oublié qui pensa la transition juste",
      authors: "Yanis Rihi",
      venue: "The Conversation France",
      venueUrl: null,
      img: "img/photo/tony-mazzocchi.jpg",
      intro: "I wrote this portrait at the invitation of an environmental journalist at The Conversation France, who wanted readers to discover the man behind the idea of a just transition. Going back through my research notes, I traced the origins of a now global concept through the life of its inventor, with one question in mind: how did a trade-union proposal designed decades ago to protect American workers become one of the rallying cries of global climate policy?",
      abstractLabel: "Résumé",
      abstract: "Qui se souvient de Tony Mazzocchi ? En refusant d’opposer emplois et exigences environnementales, ce syndicaliste new-yorkais conceptualisa l’idée de transition juste abondamment reprise aujourd’hui, même à la COP30, par exemple. Dans ses actions, le militant syndical a lié étroitement les combats environnementaux aux enjeux sociaux et sanitaires, mais également aux luttes contre le racisme et le sexisme.",
      links: [
        { label: "Read in The Conversation France", url: "https://doi.org/10.64628/AAK.93pvrem9k" }
      ],
      tags: ["Justice climatique", "Transition écologique", "Syndicalisme", "États-Unis"]
    },

    {
      id: "cjds-book-review",
      type: "review", lang: "EN", date: "2026-05",
      title: "The geopolitics of green colonialism: global justice and ecosocial transitions, edited by Breno Bringel, Miriam Lang and Mary Ann Manahan",
      authors: "Yanis Rihi",
      venue: "Canadian Journal of Development Studies / Revue canadienne d'études du développement",
      venueUrl: "https://doi.org/10.1080/02255189.2026.2665092",
      img: "img/photo/cjds-book-review.jpg",
      intro: "In this review for the Canadian Journal of Development Studies, I discuss an edited volume (Pluto Press, 2024) that shows how today’s energy transition reorganises, rather than breaks with, colonial patterns of extraction, debt and dispossession, and that gathers the alternatives already taking shape in the Global South. It is the academic counterpart of the longer essay I wrote for the Undisciplined Environments blog.",
      links: [
        { label: "Read on the journal's website", url: "https://www.tandfonline.com/doi/full/10.1080/02255189.2026.2665092" },
        { label: "Read the longer essay", url: "#p-geopolitics-green-colonialism" }
      ],
      tags: ["Green colonialism", "Energy transitions", "Global South", "Global justice", "Ecosocial transitions"]
    },

    {
      id: "jetp-senegal",
      type: "media", lang: "FR", date: "2026-04",
      title: "Comment la justice climatique risque de devenir un instrument de domination : le cas du Just Energy Transition Partnership (JETP) au Sénégal",
      authors: "Yanis Rihi",
      venue: "The Conversation France",
      venueUrl: null,
      img: "img/photo/jetp-senegal.jpg",
      intro: "Ahead of five weeks of fieldwork in Dakar in May 2026, carried out for my doctoral research on Senegal’s Just Energy Transition Partnership, I wrote this piece to introduce a general audience to JETPs, a new generation of climate finance mechanisms, and to the questions their implementation raises.",
      abstractLabel: "Résumé",
      abstract: "C’est un projet à 2,5 milliards d’euros qui se réclame de la justice climatique. Le Just Energy Transition Partnerships, ou JETP, est censé aider le Sénégal à se décarboner, avec des financements européens et canadiens. Mais quand on regarde la nature des fonds et le contexte géopolitique, une question reste en suspens : ce mécanisme n’entretient-il pas les inégalités actuelles ?",
      links: [
        { label: "Read in The Conversation France", url: "https://doi.org/10.64628/AAK.mwjhcnwrw" }
      ],
      tags: ["Transition énergétique", "Sénégal", "France", "Canada", "Inégalités", "Justice climatique", "Nords-Suds"]
    },

    {
      id: "dwise-dataset",
      type: "dataset", lang: "EN", date: "2026",
      title: "DWISE – Doctoral Work and Inequalities in Scientific Ecosystems",
      authors: "Faye, D. B., Madioune, É. M., Nguirane, M. M., Randrianandrasana, R. A., Mathieu, A., Pian, L., Rihi, Y., Santini, S.",
      venue: "DataSuds (IRD)",
      venueUrl: "https://doi.org/10.23708/ZRDYJU",
      img: "img/art/dwise-dataset.svg",
      intro: "This dataset comes from the mixed-methods survey on doctoral conditions and open science that our working group carried out in two waves of fieldwork, in May and September 2025, among doctoral students of two doctoral schools of Université Cheikh Anta Diop in Dakar: EDEQUE (Water, Quality and Uses of Water) and ETHOS. It is available on demand to other researchers on DataSuds, the IRD’s research data repository.",
      links: [
        { label: "Request access on DataSuds (available on demand)", url: "https://doi.org/10.23708/ZRDYJU" }
      ],
      tags: ["Inégalités doctorales", "Open science", "Senegal", "Research data"]
    },

    {
      id: "geopolitics-green-colonialism",
      type: "media", lang: "EN", date: "2025-12",
      title: "Geopolitics of green colonialism: decarbonising, but for whom, and at what cost?",
      authors: "Yanis Rihi",
      venue: "Undisciplined Environments",
      venueUrl: "https://undisciplinedenvironments.org",
      img: "img/photo/geopolitics-green-colonialism.jpg",
      credit: { text: "Illustration by Othman Selmi. Originally published by the Transnational Institute in the essay “Resisting the new green colonialism” by Sabre Ammar (25 October 2024).", url: "https://www.tni.org/en/article/resisting-the-new-green-colonialism" },
      intro: "For the blog Undisciplined Environments, I wrote this review essay on an edited volume about green colonialism. Reading it shaped my subsequent research, which now extends to the international political economy of decarbonisation. A shorter, peer-reviewed version of this review appeared in the Canadian Journal of Development Studies in May 2026.",
      abstractLabel: "Summary",
      abstract: "As the energy transition becomes a global imperative, unease persists: behind the rhetoric of climate urgency, its socio-ecological costs are systematically outsourced to the Global South. The Geopolitics of Green Colonialism shows with striking clarity that today’s transition does not break with colonial history; it reorganises it through extraction, debt, land declared “empty,” and large-scale infrastructures imposed in the name of sustainability. From the lithium boom in Latin America to solar and hydrogen megaprojects in Africa, the book maps how the decarbonisation consensus hinges on shifting impacts away from the Global North to preserve its energy-intensive way of life. The energy may be greener, but the power relations remain remarkably unchanged. Yet the book moves beyond diagnosis. It brings together alternatives that are already taking shape, such as African ecofeminisms, community-led energy initiatives, Latin American post-extractivist movements, and emerging forms of eco-territorial internationalism. These experiences demonstrate how transitions can be reoriented around the territories, knowledges, and struggles most affected by what is increasingly being referred to as “green colonialism”.",
      links: [
        { label: "Read the full blog post", url: "https://undisciplinedenvironments.org/2025/12/03/geopolitics-of-green-colonialism-decarbonising-but-for-whom-and-at-what-cost/" },
        { label: "See the journal review", url: "#p-cjds-book-review" }
      ],
      tags: ["Energy transitions", "Global South", "Just transitions", "Green colonialism", "Decarbonization"]
    },

    {
      id: "odd-transitions-justes",
      type: "article", lang: "FR", date: "2025-12",
      title: "Des ODD aux transitions justes : reconfiguration critique de la gouvernance de la soutenabilité dans les Suds",
      authors: "Yanis Rihi",
      venue: "Mondes en développement, 53(3), 55–72",
      venueUrl: "https://shs.cairn.info/revue-mondes-en-developpement?lang=fr",
      img: "img/photo/odd-transitions-justes.jpg",
      intro: "Published in Mondes en développement in December 2025, this article asks why the Sustainable Development Goals struggle to take hold in the Global South, and how just transitions are reshaping the institutional, financial and democratic frameworks of sustainability governance.",
      abstractLabel: "Résumé",
      abstract: "À mi-parcours de l’Agenda 2030, les ODD peinent à s’imposer dans les Suds, en raison de contraintes structurelles et d’asymétries persistantes. Cet article analyse les rapports Nords-Suds et les inégalités qu’ils produisent. Il revient sur les limites de l’agenda du développement durable tel qu’appliqué dans les Suds, puis examine comment les transitions justes, progressivement intégrées à leurs stratégies de planification, cherchent à répondre aux défis communs de la décarbonation (informalité, précarité énergétique, dépendance financière, absence de données). L’émergence de ces transitions justes invite à redéfinir les cadres institutionnels, financiers et démocratiques de la gouvernance pour mieux conjuguer justice et soutenabilité.",
      links: [
        { label: "Read on the journal's website", url: "https://shs.cairn.info/revue-mondes-en-developpement-2025-3-page-55?lang=fr" }
      ],
      tags: ["Transitions justes", "Soutenabilité", "Inégalités", "Rapports Nords-Suds", "Gouvernance", "ODD"]
    },

    {
      id: "gtdid-chapter",
      type: "chapter", lang: "FR", date: "2025-12",
      title: "Inégalités doctorales entre les Nords et les Suds : une première approche à partir de la littérature",
      authors: "Mathieu, A., Rihi, Y., Massera, M., Moign, L., Nguirane, M. M., Madioune, E. M., Randriantseheno, M. N. F., Pian, L.",
      venue: "Études doctorales africaines : diversité de situations et enjeux communs (IRD Éditions & African Minds)",
      venueUrl: "https://www.editions.ird.fr/produit/747/9782709930802/etudes-doctorales-africaines",
      img: "img/photo/gtdid-chapter.jpg",
      intro: "Our Working Group on Doctoral Disparities and Inequalities (GTDID) wrote this chapter for a volume on the situations and shared challenges of African doctoral students, edited by J.-B. Meyer, A. Lounaci and M. Berguerna. Beyond the scientific contribution, it was a deeply collective experience: eight voices from Madagascar, Senegal and France, combining perspectives from the social sciences and from very different fields. Coordinating such diversity was sometimes a challenge, but above all a real intellectual pleasure, and it opened the way to new research on the topic.",
      abstractLabel: "Résumé du chapitre",
      abstract: "Ce chapitre explore les inégalités doctorales Nords-Suds, en se concentrant sur les défis rencontrés par les doctorants africains. À travers une première exploration de la littérature, nous abordons les inégalités structurelles au sein des pratiques de recherche internationales et leurs racines historiques, mettant en évidence leurs répercussions sur les conditions doctorales dans les Suds. Nous examinons ensuite les inégalités en matière d’accès, de financement, de conditions de travail et d’études, ainsi que les obstacles liés au genre et à la mobilité internationale. Notre analyse révèle un panorama complexe d’inégalités structurelles, socio-économiques et institutionnelles, exacerbant les défis auxquels sont confrontés les doctorants des Afriques. En mettant en lumière les obstacles spécifiques à l’accès et à la réussite des études doctorales sur le continent africain, cet article contribue au débat sur la nécessité d’une coopération internationale plus équitable et d’un renforcement des capacités institutionnelles et financières pour promouvoir une science plus inclusive et juste.",
      links: [
        { label: "Open-access version (HAL)", url: "https://shs.hal.science/halshs-05382241v1/document" },
        { label: "Read the book (IRD Éditions, open access)", url: "https://www.editions.ird.fr/produit/747/9782709930802/etudes-doctorales-africaines" }
      ],
      tags: ["Inégalités doctorales", "Justice épistémique", "Marché international de la recherche", "Gouvernance académique"]
    },

    {
      id: "climat-inegalites-nords-suds",
      type: "media", lang: "FR", date: "2025-11",
      title: "Comment lutter contre le changement climatique sans creuser les inégalités entre Nords et Suds ?",
      authors: "Yanis Rihi",
      venue: "The Conversation France",
      venueUrl: null,
      img: "img/photo/climat-inegalites-nords-suds.jpg",
      credit: { text: "Activists of the Belém Action Mechanism for a Global Just Transition demonstrating at COP30, 11 November 2025. Photo: Mauro Pimentel/AFP." },
      intro: "Written in the wake of COP30 in Belém, this piece reflects on the place of asymmetrical relations between the Global North and South in international climate negotiations, and on the recent rise of the just transition concept in global arenas.",
      abstractLabel: "Résumé",
      abstract: "Alors qu’à Belém, la COP30 a échoué à accélérer la lutte contre le changement climatique, une question demeure, abyssale : peut-on lutter contre le changement climatique sans accroître les inégalités entre populations ? En d’autres termes, peut-on œuvrer à une transition juste ? Pour répondre à cette question, il faut tout à la fois revenir en arrière et ausculter les différentes dimensions de la justice climatique.",
      links: [
        { label: "Read in The Conversation France", url: "https://doi.org/10.64628/AAK.6c4umqtxn" }
      ],
      tags: ["COP30", "Accord de Paris", "Inégalités", "Transitions justes", "Justice climatique", "Rapports Nords-Suds"]
    },

    {
      id: "umi-report",
      type: "report", lang: "FR", date: "2023-12",
      title: "Disparités doctorales entre Nord et Sud : bilan et stratégies de « coordination juste » à l’UMI SOURCE (2022-2023)",
      authors: "Mathieu, A., Pian, L., Ba, M., Madioune, M. E., Moign, L., N’Da, L., Nguirane, M. M., Miahy, N. F. R., Rihi, Y.",
      venue: "Research report (HAL)",
      venueUrl: null,
      img: "img/photo/umi-report.jpg",
      intro: "Written collectively by doctoral students of UMI SOURCE, this report takes stock of two years of work to bring the laboratory’s doctoral students in France, Senegal, Côte d’Ivoire and Madagascar together on a fairer footing. It also tells how our working group on doctoral inequalities came to be.",
      abstractLabel: "Résumé",
      abstract: "Entre 2022 et 2023, l’UMI SOURCE a entrepris une transformation significative dans l’intégration doctorale, visant à améliorer la coopération et l’équité entre ses antennes du Nord et des Suds. Ce document présente un bilan de ces dynamiques, mettant en lumière les défis initiaux, les stratégies adoptées, et les succès obtenus. Les initiatives telles que les ateliers mensuels inter-antennes, l’appropriation de plateformes d’échanges, et la création du Groupe de Travail sur les Disparités et les Inégalités Doctorales (GTDID) ont contribué à proposer une meilleure intégration des doctorants et à promouvoir une recherche collaborative et équitable. Même si du chemin reste à parcourir, ces actions ont permis de surmonter quelques réticences initiales liées à la diversité culturelle et géographique, ouvrant la voie à de nouvelles collaborations et recherches communes.",
      links: [
        { label: "Read the report (HAL)", url: "https://hal-lara.archives-ouvertes.fr/hal-04336522v1/document" }
      ],
      tags: ["Inégalités doctorales", "Collaboration scientifique", "Équité académique", "Dialogue Nords-Suds"]
    }

  ],

  /* ------------------------------------------------------------------
     TALKS (page Talks) — kind : "conference", "colloquium", "seminar" ou "facilitation"
     ------------------------------------------------------------------ */
  talkKinds: {
    conference: "International conferences",
    colloquium: "Colloquia and study days",
    seminar: "Seminars and workshops",
    facilitation: "Roundtables and facilitation"
  },
  talks: [
    { date: "2026-11", kind: "seminar", title: "La fabrique du Partenariat pour une Transition Énergétique Juste (JETP) sénégalais : dette, souveraineté et justice sociale", event: "Séminaire UMI SOURCE", place: "Paris, France" },
    { date: "2026-09", kind: "seminar", title: "Le Just Energy Transition Partnership (JETP) sénégalais à l’épreuve de la coopération climatique internationale : lecture critique et enseignements", event: "Journées thématiques « Les transitions énergétiques dans les Suds » (2nd edition), IRD", place: "Pau, France" },
    { date: "2026-04", kind: "seminar", title: "Les inéquités en science et la perception de la science ouverte chez les doctorant·es à Dakar", event: "Journées Science Ouverte SHS, Mission Science Ouverte de l’IRD & Humathèque", place: "Paris, France" },
    { date: "2026-03", kind: "conference", title: "Renewable energy development in Africa: neoliberal green colonialism and emerging forms of appropriation", event: "International Conference on the Political Economy of Just Energy Transitions and Inequality in Africa, Centre for Social Policy Studies (CSPS), University of Ghana", place: "Accra, Ghana" },
    { date: "2026-03", kind: "seminar", title: "La science de la durabilité face au défi des inégalités de recherche", event: "Workshop du GT Inégalités de l’IRD", place: "Paris, France" },
    { date: "2026-01", kind: "colloquium", title: "Déploiement des renouvelables en Afrique : entre injustices et leviers juridiques pour une transition juste", event: "International colloquium « Bâtir un droit du changement climatique : justice climatique, transition juste », Institut d’Études Avancées de Paris, ISJPS, Université Paris 1 Panthéon-Sorbonne", place: "Paris, France" },
    { date: "2025-09", kind: "facilitation", title: "Facilitation of the workshop “Energy transitions in the Global South through the prism of inequalities, access and justice”", event: "Journées thématiques « Les transitions énergétiques dans les Suds », IRD", place: "Paris, France" },
    { date: "2025-06", kind: "seminar", title: "Avancées des travaux du groupe de travail : disparités et inégalités doctorales", event: "Journées scientifiques de l’UMI SOURCE", place: "Mahajanga, Madagascar" },
    { date: "2025-04", kind: "conference", title: "Beyond sustainable development? Exploring the rise of just transitions from a Global North–South perspective", event: "International Annual Conference of the Centre of African Studies (CAS), Climate Dynamics and the Politics of a Post-Carbon Africa, University of Edinburgh", place: "Edinburgh, United Kingdom" },
    { date: "2025-04", kind: "colloquium", title: "Presentation of my doctoral research", event: "PhD Day 2025, Chaire Économie du Climat", place: "Paris, France" },
    { date: "2024-12", kind: "conference", title: "Just transitions: a new approach to the international governance of sustainability", event: "International Conference on Sustainability, Environment, and Social Transition in Economics and Finance (SESTEF)", place: "Paris, France" },
    { date: "2024-11", kind: "colloquium", title: "Transition(s) juste(s) : continuité ou rupture avec le paradigme du développement durable ?", event: "Journées doctorales « Regards critiques sur le développement » (3rd edition), GEMDEV", place: "Paris, France" },
    { date: "2024-11", kind: "colloquium", title: "Vers une transition juste de la recherche : le cas d’une unité mixte internationale (UMI)", event: "Labos 1point5 colloquium (3rd edition), Empreinte environnementale et soutenabilité des activités de recherche", place: "Paris, France" },
    { date: "2024-05", kind: "colloquium", title: "Transition(s) juste(s) : continuité ou rupture avec le paradigme du développement durable ?", event: "XXXIXes Journées du développement de l’Association Tiers-Monde, Le développement en débat : savoirs et politiques au XXIe siècle", place: "Paris, France" },
    { date: "2024-05", kind: "seminar", title: "Groupe de travail sur les disparités et inégalités doctorales (GTDID) : de la genèse aux perspectives de recherche", event: "Journées scientifiques de l’UMI SOURCE (JUMI)", place: "Paris, France" },
    { date: "2024-05", kind: "facilitation", title: "Roundtable “Toward a just decarbonisation trajectory for the laboratory”", event: "Journées scientifiques de l’UMI SOURCE (JUMI)", place: "Paris, France" },
    { date: "2024-02", kind: "seminar", title: "Inégalités doctorales entre les Nords et les Suds : une première exploration à partir de la littérature", event: "Journées d’étude du GT Inégalités de l’IRD, La (re)production des inégalités : contextes, sens et usages", place: "Paris, France" }
  ],

  /* ------------------------------------------------------------------
     TEACHING (page Teaching)
     ------------------------------------------------------------------ */
  teaching: [
    {
      period: "2026 – 2027",
      position: "Temporary Teaching and Research Fellow (ATER)",
      institution: "Université Paris-Saclay / UVSQ",
      total: "192 hours",
      courses: [
        { name: "Macroeconomics", level: "BSc 1, Economics and Management", hours: 108, format: "Tutorials (teaching assistant)" },
        { name: "Microeconomics: introduction to game theory", level: "BSc 3, Economics and Management & Applied Mathematics and Social Sciences (MIASHS)", hours: 48, format: "Tutorials (teaching assistant)" },
        { name: "Major contemporary economic issues", level: "BSc 1, Economics and Management", hours: 12, format: "Lectures" },
        { name: "Environmental ethics", level: "MSc 1, Political Economy and Institutions", hours: 12, format: "Lectures" }
      ]
    },
    {
      period: "2024 – 2026",
      position: "Adjunct Lecturer",
      institution: "Université Paris-Saclay / UVSQ",
      total: null,
      courses: [
        { name: "Microeconomics: introduction to game theory", level: "BSc 3, Economics and Management & Applied Mathematics and Social Sciences (MIASHS)", hours: 72, label: "36 h × 2", format: "Tutorials (teaching assistant)" },
        { name: "Environmental ethics", level: "MSc 1, Political Economy and Institutions", hours: 12, format: "Lectures" }
      ]
    }
  ],
  supervision: [
    { period: "2024 – 2026", what: "Supervised project (×1)", level: "MSc 2, Political Economy and Institutions" },
    { period: "2024 – 2026", what: "Year-end dissertations (×5)", level: "BSc 3, Applied Mathematics and Social Sciences (MIASHS)" }
  ],

  /* ------------------------------------------------------------------
     SERVICE (page Service) — end : null = en cours
     ------------------------------------------------------------------ */
  service: [
    { start: 2023, end: 2025, title: "PhD student representative", org: "UMI SOURCE laboratory",
      text: "For two years, I coordinated the cross-site network of the laboratory’s doctoral students in France, Senegal, Côte d’Ivoire and Madagascar, and organised scientific events for them: poster sessions, “My Thesis in 180 Seconds”, article presentations and cross-site doctoral seminars." },
    { start: 2023, end: null, title: "Co-lead of the Working Group on Doctoral Disparities and Inequalities (GTDID)", org: "UMI SOURCE",
      text: "I co-founded and co-lead this group of doctoral researchers from the four UMI SOURCE hubs, which studies how unequal funding, resources and working conditions shape doctoral training between the Global North and South. We organise seminars, publish together and produce open data.",
      url: "https://www.umi-source.uvsq.fr/gt-disparites-et-inegalites-doctorales" },
    { start: 2025, end: null, title: "Steering committee member, AJALALA programme for early-career researchers", org: "Future Earth Pathways",
      text: "I sit on the steering committee of the 2025–2026 and 2026–2027 cohorts of this transdisciplinary and hybrid training programme in sustainability science for societal transformation, with partners in Senegal, Togo, Niger, Cameroon, Canada, Madagascar, Côte d’Ivoire and France." },
    { start: 2024, end: null, title: "Reviewer", org: "Development and Sustainability in Economics and Finance",
      text: "Peer review of manuscripts submitted to the journal." },
    { start: 2024, end: null, title: "Administrator of the laboratory’s LinkedIn account", org: "UMI SOURCE",
      text: "I promote the activities and publications of the laboratory to a wider audience." }
  ],

  /* ------------------------------------------------------------------
     ABOUT : terrains, financements, formation, langues
     ------------------------------------------------------------------ */
  fieldwork: [
    { when: "May 2026 and January 2027", title: "Evaluating Senegal’s Just Energy Transition Partnership (JETP)", place: "Dakar, Senegal",
      text: "Five weeks of fieldwork: semi-structured interviews with political, institutional, financial and civil society actors, and documentary analysis." },
    { when: "May 2025", title: "Inequalities in doctoral trajectories", place: "Dakar, Senegal",
      text: "A mixed-methods survey on doctoral conditions and open science among doctoral students of the EDEQUE and ETHOS doctoral schools at Université Cheikh Anta Diop. Carried out by our working group in two waves, in May and September 2025 (I took part in the May wave), it led to the DWISE dataset, available on demand on DataSuds." }
  ],
  funding: [
    { year: "2026", amount: "€3,000", what: "Seed Funding, Graduate School Economics & Management, Université Paris-Saclay" },
    { year: "2025", amount: "€2,500", what: "Doctoral Research Mobility Funding, Doctoral School in Economics and Management, Université Paris-Saclay" }
  ],
  education: [
    { when: "2023 –", what: "PhD in Economics", where: "Université Paris-Saclay" },
    { when: "2022 – 2023", what: "Master 2 in Political Economy and Institutions, specialisation in Economics and Evaluation of Development and Sustainability", where: "Université Paris-Saclay" },
    { when: "2021 – 2022", what: "Master 1 in Development and Environmental Studies, specialisation in Transition to Sustainability", where: "Université Paris-Saclay" },
    { when: "2018 – 2021", what: "Bachelor’s degree in Economics and Management, specialisation in Economic Analysis", where: "Université de Reims Champagne-Ardenne" }
  ],
  languages: ["French (native)", "English (C1)", "Spanish (B1)", "Arabic (A2)"],

  /* ------------------------------------------------------------------
     EN ATTENTE (non affichées sur le site)
     ------------------------------------------------------------------ */
  onHold: [
    {
      id: "transitions-justes-study",
      note: "Removed at the author's request (too old; superseded by the Environmental Politics article).",
      type: "study", lang: "FR", date: "2024-11",
      title: "Transition(s) juste(s) : continuité ou rupture avec le paradigme du développement durable ?",
      authors: "Yanis Rihi",
      venue: "Working paper (HAL)",
      venueUrl: null,
      img: null,
      intro: "Drawn from my Master’s thesis, this working paper lays the conceptual foundations of my doctoral research: the emergence of the just transition paradigm and what it means for global sustainability governance and asymmetries between the Global North and South. I presented it at the Journées du développement of the Association Tiers-Monde (May 2024) and at the GEMDEV doctoral days (November 2024).",
      abstractLabel: "Résumé",
      abstract: "Les transitions justes, nées des mouvements syndicalistes et environnementaux américains des années 1970, occupent une place centrale dans les discussions sur la soutenabilité, tant aux Nords qu’aux Suds. Cet article procède à une analyse critique de la littérature existante sur le développement durable, mettant en lumière les lacunes ayant contribué au déclin de son intérêt ainsi que la fabrique et l'interconnexion des inégalités socio-environnementales, souvent négligées. Il s’appuie sur les publications académiques et institutionnelles ; déclarations, instruments, accords et cadres législatifs nationaux et internationaux, pour retracer l’émergence et la montée en puissance récente des transitions justes à travers une chronologie. En analysant ce tournant conceptuel, du développement durable au cadre théorique des transitions justes, cet article interroge la soutenabilité de nos modèles de production, de consommation et de gouvernance. Il ouvre enfin la voie à de nouvelles perspectives en termes d’économie politique alternative, intégrant conjointement les enjeux de justice sociale, environnementale et climatique et repensant les asymétries historiquement situées entre les Nords et les Suds.",
      links: [
        { label: "Read the working paper (HAL)", url: "https://shs.hal.science/halshs-04774255v1/document" }
      ],
      tags: ["Transition(s) juste(s)", "Soutenabilité", "Développement durable", "Inégalités", "Économie politique"]
    },
    {
      id: "cooling-demand-athens",
      note: "Rejected; manuscript in progress (When Climate Change Confronts Energy Inequality: Lessons from Athens, Greece).",
      type: "article", lang: "EN", date: "2026",
      title: "Climate change and energy inequality: evidence from cooling demand in Athens, Greece",
      authors: "Panayotis, G. M., Goutte, S., Arsenios-Georgios, N. & Rihi, Y.", venue: "", img: null,
      intro: "This collaborative and empirical work connects climate change to urban energy justice, extending my broader interest in how ecological transitions intersect with structural inequalities.",
      abstractLabel: "Abstract",
      abstract: "Climate change is fundamentally reshaping thermal conditions in cities, with Mediterranean urban centers experiencing acute and asymmetric warming trends. Athens, Greece, a historic metropolis and economically vital global tourism hotspot, emerges as a critical case for informing place-based policy interventions across climate-vulnerable, tourism-reliant cities in the Global South and Mediterranean region. While maximum temperatures often dominate climate discourse, this study highlights the intensifying rise in minimum temperatures as an important but comparatively underexamined dimension of the urban thermal environment. Using monthly data covering the period 1979–2023, we investigate the relationship between elevated minimum, average, and maximum temperatures and weather-induced cooling requirements in Athens, measured by Cooling Degree Days (CDD). CDD captures the climatic component of buildings’ cooling demand and, since these cooling requirements are met through electrically powered appliances, higher CDD may be accompanied by higher electricity demand and consumption. Our empirical strategy leverages a suite of robust econometric techniques combining dynamic conditional correlation analysis, baseline OLS models with heteroskedasticity-robust standard errors, conventional and year-block bootstrap inference, alternative semi-log and inverse-hyperbolic-sine specifications, full-sample OLS and Tobit models, and ARDL models complemented by dynamic simulations. Across alternative samples, functional forms, and inference procedures, higher average, maximum, minimum, and maximum nighttime temperatures remain positively and statistically significantly associated with cooling requirements, which may substantially increase baseline energy use, intensify peak load pressures, and accelerate wear on energy infrastructure. More critically, this thermal dynamic has important distributional implications: low-income populations, often residing in poorly insulated buildings and facing limited access to efficient cooling, are disproportionately exposed to thermal discomfort and energy insecurity. This study contributes to the discussion on urban resilience by investigating the interdependence of climate adaptation, energy justice, and local economic realities.",
      links: [],
      tags: ["Climate change adaptation", "Cooling demand", "Energy consumption", "Inequality", "Just transitions", "Urban resilience", "Athens"]
    },
    {
      id: "green-jobs-chapter",
      note: "Book still in production and printing.",
      type: "chapter", lang: "FR", date: "2026",
      title: "Penser les transitions justes dans les Suds : enjeux et perspectives de quantification pour les politiques d’emplois verts",
      authors: "Mathieu, A. & Rihi, Y.",
      venue: "Politiques de développement, acteurs, diagnostics et évaluations, ed. by H. Gérardin & M. Clément",
      img: null,
      intro: "Back in 2024, I had the pleasure of co-authoring this chapter with my colleague Alexandre Mathieu. It emerged from many informal discussions where we sought to bring together our respective doctoral themes. The editors of this collective volume kindly accepted our proposal, which became the 8th chapter.",
      abstractLabel: "Summary",
      abstract: "The chapter examines how the concept of green jobs, often defined and operationalised by Global North institutions, can be meaningfully adapted to the structural and socio-economic realities of the Global South. It critically analyses the Just Transition Score (JTS) and other existing indicators, questioning their methodological assumptions and their relevance for guiding public policy. By doing so, it argues for developing more inclusive and context-sensitive measurement frameworks that integrate employment, social justice, and environmental sustainability as interdependent dimensions of just transitions.",
      links: [],
      tags: ["Transitions justes", "Emplois verts", "Gouvernance", "Mesure", "Inégalités"]
    }
  ]
};
