const questions = [
    // Cycle 1
    {
        "en": "Import tariffs on foreign goods should be eliminated.",
        "fr": "Les droits de douane sur les importations devraient être supprimés.",
        "effect": {"econ": -15.3, "govt": 0}
    },
    {
        "en": "Governments should never be allowed to mandate backdoors in end-to-end encrypted messaging.",
        "fr": "L'État ne devrait jamais pouvoir imposer de porte dérobée dans les messageries chiffrées de bout en bout.",
        "effect": {"econ": 0, "govt": 18.0}
    },

    // Cycle 2
    {
        "en": "Major commercial banks should be owned and operated by the state.",
        "fr": "Les grandes banques commerciales devraient être détenues et gérées par l'État.",
        "effect": {"econ": 25.9, "govt": 0}
    },
    {
        "en": "Governments should legally require social media platforms to remove hate speech.",
        "fr": "L'État devrait obliger légalement les réseaux sociaux à supprimer les discours de haine.",
        "effect": {"econ": 0, "govt": -10.3}
    },

    // Cycle 3
    {
        "en": "Public pensions should be replaced by individual funded retirement accounts.",
        "fr": "Les retraites publiques devraient être remplacées par des comptes de capitalisation individuels.",
        "effect": {"econ": -6.4, "govt": 0}
    },
    {
        "en": "Freedom of speech should protect offensive views as long as they do not incite violence.",
        "fr": "La liberté d'expression doit protéger les propos offensants tant qu'ils n'incitent pas à la violence.",
        "effect": {"econ": 0, "govt": 30.0}
    },

    // Cycle 4
    {
        "en": "Healthcare should be provided as a universal public service funded through taxation.",
        "fr": "Les soins de santé devraient être assurés par un service public universel financé par l'impôt.",
        "effect": {"econ": 6.2, "govt": 0}
    },
    {
        "en": "Automated facial recognition should be deployed in public spaces.",
        "fr": "La reconnaissance faciale automatisée devrait être déployée dans l'espace public.",
        "effect": {"econ": 0, "govt": -15.1}
    },

    // Cycle 5
    {
        "en": "Income tax should be a flat percentage rate rather than a progressive bracket system.",
        "fr": "L'impôt sur le revenu devrait être un taux proportionnel unique plutôt qu'un barème progressif.",
        "effect": {"econ": -7.3, "govt": 0}
    },
    {
        "en": "Personal possession of recreational drugs should be decriminalized for adults.",
        "fr": "La détention personnelle de drogues récréatives devrait être dépénalisée pour les adultes.",
        "effect": {"econ": 0, "govt": 15.0}
    },

    // Cycle 6
    {
        "en": "Private profit should have no place in essential needs such as housing.",
        "fr": "La recherche du profit privé ne devrait pas exister dans les besoins essentiels comme le logement.",
        "effect": {"econ": 5.0, "govt": 0}
    },
    {
        "en": "During national emergencies, the executive branch should be able to suspend civil liberties temporarily.",
        "fr": "En situation d'urgence nationale, le pouvoir exécutif devrait pouvoir suspendre temporairement les libertés civiles.",
        "effect": {"econ": 0, "govt": -21.6}
    },

    // Cycle 7
    {
        "en": "Public deficits should be reduced by cutting government spending rather than raising taxes.",
        "fr": "Les déficits publics devraient être réduits en baissant les dépenses publiques plutôt qu'en augmentant les impôts.",
        "effect": {"econ": -5.0, "govt": 0}
    },
    {
        "en": "Consensual adult sex work should be legal.",
        "fr": "La prostitution librement consentie entre adultes devrait être légale.",
        "effect": {"econ": 0, "govt": 14.0}
    },

    // Cycle 8
    {
        "en": "Large corporations should be collectively owned and managed by their workers rather than private shareholders.",
        "fr": "Les grandes entreprises devraient être détenues et gérées collectivement par leurs travailleurs plutôt que par des actionnaires privés.",
        "effect": {"econ": 30.0, "govt": 0}
    },
    {
        "en": "Governments should impose strict annual quotas on immigration.",
        "fr": "L'État devrait imposer des quotas annuels stricts sur l'immigration.",
        "effect": {"econ": 0, "govt": -11.8}
    },

    // Cycle 9
    {
        "en": "Environmental regulations on businesses should be repealed in favor of civil liability lawsuits.",
        "fr": "Les réglementations environnementales sur les entreprises devraient être supprimées au profit de la seule responsabilité civile.",
        "effect": {"econ": -21.3, "govt": 0}
    },
    {
        "en": "State policing should be replaced by voluntary or private security arrangements.",
        "fr": "La police étatique devrait être remplacée par des dispositifs de sécurité volontaires ou privés.",
        "effect": {"econ": 0, "govt": 21.1}
    },

    // Cycle 10
    {
        "en": "Governments should tax industrial carbon emissions.",
        "fr": "L'État devrait taxer les émissions industrielles de carbone.",
        "effect": {"econ": 5.0, "govt": 0}
    },
    {
        "en": "Courts should apply mandatory minimum prison sentences to repeat offenders.",
        "fr": "La justice devrait appliquer des peines de prison minimales obligatoires aux récidivistes.",
        "effect": {"econ": 0, "govt": -9.3}
    },

    // Cycle 11
    {
        "en": "Antitrust laws should be repealed so the state never blocks private monopolies.",
        "fr": "Les lois antitrust devraient être abrogées afin que l'État n'empêche jamais la formation d'un monopole privé.",
        "effect": {"econ": -25.8, "govt": 0}
    },
    {
        "en": "Medical aid in dying should be legal for competent adults with incurable illnesses.",
        "fr": "L'aide médicale à mourir devrait être légale pour les adultes capables atteints de maladies incurables.",
        "effect": {"econ": 0, "govt": 11.7}
    },

    // Cycle 12
    {
        "en": "Labor law should restrict economic layoffs by requiring prior administrative approval.",
        "fr": "Le droit du travail devrait restreindre les licenciements économiques en exigeant une autorisation administrative préalable.",
        "effect": {"econ": 14.0, "govt": 0}
    },
    {
        "en": "The state should be able to censor news outlets that undermine public order.",
        "fr": "L'État devrait pouvoir censurer les médias qui portent atteinte à l'ordre public.",
        "effect": {"econ": 0, "govt": -28.3}
    },

    // Cycle 13
    {
        "en": "Inheritance taxes on family estates should be abolished.",
        "fr": "Les droits de succession sur les patrimoines familiaux devraient être supprimés.",
        "effect": {"econ": -6.2, "govt": 0}
    },
    {
        "en": "Abortion should be legal on request during the early stages of pregnancy.",
        "fr": "L'interruption volontaire de grossesse devrait être légale sur simple demande en début de grossesse.",
        "effect": {"econ": 0, "govt": 11.9}
    },

    // Cycle 14
    {
        "en": "An annual progressive wealth tax should be levied on large net fortunes.",
        "fr": "Un impôt annuel progressif sur la fortune devrait être prélevé sur les grands patrimoines nets.",
        "effect": {"econ": 6.7, "govt": 0}
    },
    {
        "en": "Compulsory military service should be required for all young adults.",
        "fr": "Un service militaire obligatoire devrait être imposé à tous les jeunes adultes.",
        "effect": {"econ": 0, "govt": -7.9}
    },

    // Cycle 15
    {
        "en": "Public rail networks should be privatized.",
        "fr": "Les réseaux ferroviaires publics devraient être privatisés.",
        "effect": {"econ": -11.5, "govt": 0}
    },
    {
        "en": "All recreational drugs, including hard drugs, should be legal for adults.",
        "fr": "Toutes les drogues récréatives, y compris les drogues dures, devraient être légales pour les adultes.",
        "effect": {"econ": 0, "govt": 18.6}
    },

    // Cycle 16
    {
        "en": "The state should fund free public primary and secondary education for all children.",
        "fr": "L'État devrait financer une éducation primaire et secondaire publique gratuite pour tous les enfants.",
        "effect": {"econ": 5.0, "govt": 0}
    },
    {
        "en": "Police should be allowed to conduct warrantless stop-and-search checks in high-crime areas.",
        "fr": "La police devrait pouvoir effectuer des contrôles et fouilles sans mandat dans les zones à forte criminalité.",
        "effect": {"econ": 0, "govt": -14.7}
    },

    // Cycle 17
    {
        "en": "Public education funding should be distributed as vouchers that families can use at private schools.",
        "fr": "Le financement public de l'éducation devrait être distribué sous forme de chèques utilisables dans les écoles privées.",
        "effect": {"econ": -18.4, "govt": 0}
    },
    {
        "en": "Compulsory schooling laws should be abolished so parents can choose not to school their children.",
        "fr": "L'instruction obligatoire devrait être supprimée afin que les parents puissent choisir de ne pas scolariser leurs enfants.",
        "effect": {"econ": 0, "govt": 22.4}
    },

    // Cycle 18
    {
        "en": "Residential rents should be capped by law in major cities.",
        "fr": "Les loyers résidentiels devraient être plafonnés par la loi dans les grandes villes.",
        "effect": {"econ": 10.3, "govt": 0}
    },
    {
        "en": "Mandatory age verification should be enforced by law on adult websites.",
        "fr": "Une vérification d'âge obligatoire devrait être imposée par la loi sur les sites pour adultes.",
        "effect": {"econ": 0, "govt": -11.6}
    },

    // Cycle 19
    {
        "en": "Corporate income tax rates should be lowered.",
        "fr": "Le taux d'impôt sur les sociétés devrait être abaissé.",
        "effect": {"econ": -10.9, "govt": 0}
    },
    {
        "en": "State-mandated professional licenses for doctors and lawyers should be abolished.",
        "fr": "Les diplômes et licences d'État obligatoires pour exercer comme médecin ou avocat devraient être supprimés.",
        "effect": {"econ": 0, "govt": 14.6}
    },

    // Cycle 20
    {
        "en": "Productive assets should be held in common by communities rather than owned by private investors.",
        "fr": "Les moyens de production devraient être détenus en commun par les collectivités locales plutôt que par des investisseurs privés.",
        "effect": {"econ": 23.4, "govt": 0}
    },
    {
        "en": "Publicly insulting national symbols such as the flag should be a criminal offense.",
        "fr": "L'outrage public aux symboles nationaux comme le drapeau devrait être sanctionné pénalement.",
        "effect": {"econ": 0, "govt": -14.1}
    },

    // Cycle 21
    {
        "en": "Central banks should be abolished in favor of competing private currencies.",
        "fr": "Les banques centrales devraient être supprimées au profit de monnaies privées concurrentes.",
        "effect": {"econ": -23.4, "govt": 0}
    },
    {
        "en": "National borders should be fully open to free movement of people.",
        "fr": "Les frontières nationales devraient être totalement ouvertes à la libre circulation des personnes.",
        "effect": {"econ": 0, "govt": 7.2}
    },

    // Cycle 22
    {
        "en": "Agricultural land and housing should be collectively owned rather than privately owned.",
        "fr": "Les terres agricoles et les logements devraient relever de la propriété collective plutôt que privée.",
        "effect": {"econ": 30.0, "govt": 0}
    },
    {
        "en": "Terrorism suspects should be subject to administrative detention without prior trial.",
        "fr": "Les personnes soupçonnées de terrorisme devraient pouvoir être placées en détention administrative sans procès préalable.",
        "effect": {"econ": 0, "govt": -26.0}
    },

    // Cycle 23
    {
        "en": "Public roads and highways should be privatized and funded through user tolls.",
        "fr": "Les routes et autoroutes publiques devraient être privatisées et financées par des péages.",
        "effect": {"econ": -23.4, "govt": 0}
    },
    {
        "en": "Law-abiding adults should have the legal right to own firearms for self-defense.",
        "fr": "Les adultes sans casier judiciaire devraient avoir le droit légal de détenir des armes à feu pour leur légitime défense.",
        "effect": {"econ": 0, "govt": 19.5}
    },

    // Cycle 24
    {
        "en": "The state should enforce strict food and drug safety standards on private companies.",
        "fr": "L'État devrait imposer des normes strictes de sécurité alimentaire et pharmaceutique aux entreprises privées.",
        "effect": {"econ": 8.1, "govt": 0}
    },
    {
        "en": "Street demonstrations should require prior police authorization.",
        "fr": "Les manifestations de rue devraient nécessiter une autorisation préalable de la police.",
        "effect": {"econ": 0, "govt": -24.8}
    }
];
