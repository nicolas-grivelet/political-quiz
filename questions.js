const questions = [
    // Cycle 1
    {
        "en": "Import tariffs on foreign goods should be eliminated.",
        "fr": "Les droits de douane sur les produits importés devraient être supprimés.",
        "de": "EinfuhrzÃ¶lle auf auslÃ¤ndische Waren sollten abgeschafft werden.",
        "effect": {"econ": -15.3, "govt": 0}
    },
    {
        "en": "Governments should never be allowed to mandate backdoors in end-to-end encrypted messaging.",
        "fr": "L'État ne devrait jamais pouvoir obliger les messageries chiffrées à fournir un accès aux forces de l'ordre.",
        "de": "Der Staat sollte Ende-zu-Ende-verschlÃ¼sselte Messengerdienste niemals zur Einrichtung von HintertÃ¼ren fÃ¼r SicherheitsbehÃ¶rden zwingen dÃ¼rfen.",
        "effect": {"econ": 0, "govt": 18.0}
    },

    // Cycle 2
    {
        "en": "Major commercial banks should be owned and operated by the state.",
        "fr": "Les grandes banques commerciales devraient être détenues et gérées par l'État.",
        "de": "GroÃe GeschÃ¤ftsbanken sollten im Eigentum des Staates stehen und von ihm betrieben werden.",
        "effect": {"econ": 25.9, "govt": 0}
    },
    {
        "en": "The police should be allowed to search a home without a judicial warrant in cases of serious suspicion.",
        "fr": "La police devrait pouvoir perquisitionner un domicile sans mandat d'un juge en cas de soupçon sérieux.",
        "de": "Die Polizei sollte bei begrÃ¼ndetem Verdacht eine Wohnung ohne richterlichen Durchsuchungsbeschluss durchsuchen dÃ¼rfen.",
        "effect": {"econ": 0, "govt": -10.3}
    },

    // Cycle 3
    {
        "en": "Public pensions should be replaced by individual funded retirement accounts.",
        "fr": "Les retraites publiques devraient être remplacées par des comptes de capitalisation individuels.",
        "de": "Die gesetzliche Rente sollte durch individuelle kapitalgedeckte Altersvorsorgekonten ersetzt werden.",
        "effect": {"econ": -12.0, "govt": 0}
    },
    {
        "en": "Freedom of speech should protect offensive views as long as they do not incite violence.",
        "fr": "La liberté d'expression doit protéger les propos offensants tant qu'ils n'incitent pas à la violence.",
        "de": "Die Meinungsfreiheit sollte auch beleidigende ÃuÃerungen schÃ¼tzen, solange sie nicht zu Gewalt aufrufen.",
        "effect": {"econ": 0, "govt": 15.0}
    },

    // Cycle 4
    {
        "en": "Healthcare should be provided as a universal public service funded through taxation.",
        "fr": "Les soins de santé devraient être assurés directement par l'État et financés par l'impôt.",
        "de": "Die Gesundheitsversorgung sollte als universelle Ã¶ffentliche Leistung direkt vom Staat bereitgestellt und Ã¼ber Steuern finanziert werden.",
        "effect": {"econ": 6.2, "govt": 0}
    },
    {
        "en": "Automated facial recognition should be deployed in public spaces.",
        "fr": "La police devrait pouvoir utiliser la reconnaissance faciale automatisée en temps réel dans l'espace public.",
        "de": "Die Polizei sollte im Ã¶ffentlichen Raum automatisierte Gesichtserkennung in Echtzeit einsetzen dÃ¼rfen.",
        "effect": {"econ": 0, "govt": -15.1}
    },

    // Cycle 5
    {
        "en": "Income tax should be a flat percentage rate rather than a progressive bracket system.",
        "fr": "L'impôt sur le revenu devrait être un taux proportionnel unique plutôt qu'un barème progressif.",
        "de": "Die Einkommensteuer sollte ein einheitlicher proportionaler Steuersatz statt eines progressiven Tarifs sein.",
        "effect": {"econ": -7.3, "govt": 0}
    },
    {
        "en": "Personal possession of soft recreational drugs (such as cannabis) should be decriminalized for adults.",
        "fr": "La détention personnelle de drogues douces (comme le cannabis) devrait être dépénalisée pour les adultes.",
        "de": "Der persÃ¶nliche Besitz weicher Drogen (wie Cannabis) sollte fÃ¼r Erwachsene entkriminalisiert werden.",
        "effect": {"econ": 0, "govt": 15.0}
    },

    // Cycle 6
    {
        "en": "Private profit should have no place in essential needs such as housing.",
        "fr": "La recherche du profit privé ne devrait pas exister dans les besoins essentiels comme le logement.",
        "de": "Privates Gewinnstreben sollte bei GrundbedÃ¼rfnissen wie dem Wohnen keinen Platz haben.",
        "effect": {"econ": 18.0, "govt": 0}
    },
    {
        "en": "During a health or security crisis, the government should be able to impose a curfew or ban protests by decree, without a vote in Parliament.",
        "fr": "En période de crise sanitaire ou sécuritaire, le gouvernement devrait pouvoir imposer un couvre-feu ou interdire les manifestations par décret, sans vote du Parlement.",
        "de": "In einer Gesundheits- oder Sicherheitskrise sollte die Regierung per Dekret und ohne Parlamentsbeschluss eine Ausgangssperre verhÃ¤ngen oder Demonstrationen verbieten kÃ¶nnen.",
        "effect": {"econ": 0, "govt": -21.6}
    },

    // Cycle 7
    {
        "en": "Public deficits should be reduced by cutting government spending rather than raising taxes.",
        "fr": "Les déficits publics devraient être réduits en baissant les dépenses publiques plutôt qu'en augmentant les impôts.",
        "de": "Ãffentliche Defizite sollten eher durch Senkung der Staatsausgaben als durch SteuererhÃ¶hungen abgebaut werden.",
        "effect": {"econ": -5.0, "govt": 0}
    },
    {
        "en": "Consensual adult sex work should be legal.",
        "fr": "La prostitution librement consentie entre adultes devrait être légale.",
        "de": "Einvernehmliche Sexarbeit unter Erwachsenen sollte legal sein.",
        "effect": {"econ": 0, "govt": 14.0}
    },

    // Cycle 8
    {
        "en": "Large corporations should be collectively owned and managed by their workers rather than private shareholders.",
        "fr": "Les grandes entreprises devraient être détenues et gérées collectivement par leurs travailleurs plutôt que par des actionnaires privés.",
        "de": "GroÃe Unternehmen sollten kollektiv im Eigentum ihrer BeschÃ¤ftigten stehen und von ihnen verwaltet werden, statt von privaten AktionÃ¤ren.",
        "effect": {"econ": 30.0, "govt": 0}
    },
    {
        "en": "Governments should impose strict annual quotas on immigration.",
        "fr": "L'État devrait imposer des quotas annuels stricts sur l'immigration.",
        "de": "Der Staat sollte strenge jÃ¤hrliche Obergrenzen fÃ¼r die Einwanderung festlegen.",
        "effect": {"econ": 0, "govt": -11.8}
    },

    // Cycle 9
    {
        "en": "The state should not impose any binding environmental regulations on businesses.",
        "fr": "L'État ne devrait imposer aucune norme environnementale contraignante aux entreprises.",
        "de": "Der Staat sollte Unternehmen keine verbindlichen Umweltauflagen vorschreiben.",
        "effect": {"econ": -21.3, "govt": 0}
    },
    {
        "en": "State policing should be replaced by voluntary or private security arrangements.",
        "fr": "La police étatique devrait être remplacée par des dispositifs de sécurité volontaires ou privés.",
        "de": "Die staatliche Polizei sollte durch freiwillige oder private Sicherheitsdienste ersetzt werden.",
        "effect": {"econ": 0, "govt": 21.1}
    },

    // Cycle 10
    {
        "en": "Governments should tax industrial carbon emissions.",
        "fr": "L'État devrait taxer les émissions industrielles de carbone.",
        "de": "Der Staat sollte industrielle CO2-Emissionen besteuern.",
        "effect": {"econ": 5.0, "govt": 0}
    },
    {
        "en": "Courts should apply mandatory minimum prison sentences to repeat offenders.",
        "fr": "La justice devrait appliquer des peines de prison minimales obligatoires aux récidivistes.",
        "de": "Gerichte sollten bei WiederholungstÃ¤tern zwingende Mindestfreiheitsstrafen verhÃ¤ngen.",
        "effect": {"econ": 0, "govt": -9.3}
    },

    // Cycle 11
    {
        "en": "Antitrust laws should be repealed so the state never blocks private monopolies.",
        "fr": "Les lois antitrust devraient être abrogées afin que l'État n'empêche jamais la formation d'un monopole privé.",
        "de": "Kartellgesetze sollten abgeschafft werden, damit der Staat die Bildung privater Monopole niemals verhindert.",
        "effect": {"econ": -25.8, "govt": 0}
    },
    {
        "en": "Medical aid in dying should be legal for competent adults with incurable illnesses.",
        "fr": "L'aide médicale à mourir devrait être légale pour les adultes capables atteints de maladies incurables.",
        "de": "Medizinische Sterbehilfe sollte fÃ¼r urteilsfÃ¤hige Erwachsene mit unheilbaren Krankheiten legal sein.",
        "effect": {"econ": 0, "govt": 11.7}
    },

    // Cycle 12
    {
        "en": "Labor law should restrict economic layoffs by requiring prior administrative approval.",
        "fr": "Une entreprise ne devrait pas pouvoir licencier pour motif économique sans l'accord préalable de l'État.",
        "de": "Ein Unternehmen sollte aus wirtschaftlichen GrÃ¼nden keine KÃ¼ndigungen ohne vorherige staatliche Genehmigung aussprechen dÃ¼rfen.",
        "effect": {"econ": 14.0, "govt": 0}
    },
    {
        "en": "The state should be able to suspend a media outlet that spreads information deemed misleading.",
        "fr": "L'État devrait pouvoir suspendre un média qui diffuse des informations jugées trompeuses.",
        "de": "Der Staat sollte ein Medium sperren dÃ¼rfen, das als irrefÃ¼hrend eingestufte Informationen verbreitet.",
        "effect": {"econ": 0, "govt": -28.3}
    },

    // Cycle 13
    {
        "en": "Inheritance taxes on family estates should be abolished.",
        "fr": "Les droits de succession sur les patrimoines familiaux devraient être supprimés.",
        "de": "Die Erbschaftsteuer auf FamilienvermÃ¶gen sollte abgeschafft werden.",
        "effect": {"econ": -6.2, "govt": 0}
    },
    {
        "en": "Abortion should be legal on request during the early stages of pregnancy.",
        "fr": "L'interruption volontaire de grossesse devrait être légale sur simple demande en début de grossesse.",
        "de": "Ein Schwangerschaftsabbruch sollte in der FrÃ¼hphase der Schwangerschaft auf Wunsch legal sein.",
        "effect": {"econ": 0, "govt": 11.9}
    },

    // Cycle 14
    {
        "en": "An annual progressive wealth tax should be levied on large net fortunes.",
        "fr": "Un impôt annuel progressif sur la fortune devrait être prélevé sur les grands patrimoines nets.",
        "de": "Auf groÃe NettovermÃ¶gen sollte eine jÃ¤hrliche progressive VermÃ¶gensteuer erhoben werden.",
        "effect": {"econ": 6.7, "govt": 0}
    },
    {
        "en": "Compulsory military service should be required for all young adults.",
        "fr": "Un service militaire obligatoire devrait être imposé à tous les jeunes adultes.",
        "de": "FÃ¼r alle jungen Erwachsenen sollte eine allgemeine Wehrpflicht gelten.",
        "effect": {"econ": 0, "govt": -7.9}
    },

    // Cycle 15
    {
        "en": "Public railway companies should be privatized and opened to competition.",
        "fr": "Les compagnies ferroviaires publiques devraient être privatisées et ouvertes à la concurrence.",
        "de": "Staatliche Eisenbahngesellschaften sollten privatisiert und fÃ¼r den Wettbewerb geÃ¶ffnet werden.",
        "effect": {"econ": -11.5, "govt": 0}
    },
    {
        "en": "All recreational drugs, including hard drugs, should be legal for adults.",
        "fr": "Toutes les drogues récréatives, y compris les drogues dures, devraient être légales pour les adultes.",
        "de": "Alle Freizeitdrogen, einschlieÃlich harter Drogen, sollten fÃ¼r Erwachsene legal sein.",
        "effect": {"econ": 0, "govt": 18.6}
    },

    // Cycle 16
    {
        "en": "The state should fund free public primary and secondary education for all children.",
        "fr": "L'État devrait financer une éducation primaire et secondaire publique gratuite pour tous les enfants.",
        "de": "Der Staat sollte fÃ¼r alle Kinder eine kostenlose Ã¶ffentliche Grund- und Sekundarschulbildung finanzieren.",
        "effect": {"econ": 5.0, "govt": 0}
    },
    {
        "en": "Police should be allowed to conduct warrantless stop-and-search checks in high-crime areas.",
        "fr": "La police devrait pouvoir effectuer des contrôles et fouilles sans mandat dans les zones à forte criminalité.",
        "de": "Die Polizei sollte in Gebieten mit hoher KriminalitÃ¤t verdachtsunabhÃ¤ngige Kontrollen und Durchsuchungen ohne richterlichen Beschluss durchfÃ¼hren dÃ¼rfen.",
        "effect": {"econ": 0, "govt": -14.7}
    },

    // Cycle 17
    {
        "en": "Public education funding should be distributed as vouchers that families can use at private schools.",
        "fr": "Le financement public de l'éducation devrait être distribué sous forme de chèques utilisables dans les écoles privées.",
        "de": "Ãffentliche Bildungsmittel sollten als Bildungsgutscheine verteilt werden, die Familien an Privatschulen einlÃ¶sen kÃ¶nnen.",
        "effect": {"econ": -18.4, "govt": 0}
    },
    {
        "en": "Compulsory schooling laws should be abolished so parents can choose not to school their children.",
        "fr": "L'instruction obligatoire devrait être supprimée afin que les parents puissent choisir de ne pas scolariser leurs enfants.",
        "de": "Die Schulpflicht sollte abgeschafft werden, damit Eltern selbst entscheiden kÃ¶nnen, ihre Kinder nicht zur Schule zu schicken.",
        "effect": {"econ": 0, "govt": 22.4}
    },

    // Cycle 18
    {
        "en": "Residential rents should be capped by law in major cities.",
        "fr": "Les loyers résidentiels devraient être plafonnés par la loi dans les grandes villes.",
        "de": "Wohnungsmieten sollten in GroÃstÃ¤dten gesetzlich gedeckelt werden.",
        "effect": {"econ": 10.3, "govt": 0}
    },
    {
        "en": "Mandatory age verification should be enforced by law on adult websites.",
        "fr": "Une vérification d'âge obligatoire devrait être imposée par la loi sur les sites pour adultes.",
        "de": "Auf Websites fÃ¼r Erwachsene sollte gesetzlich eine verpflichtende Altersverifikation vorgeschrieben sein.",
        "effect": {"econ": 0, "govt": -11.6}
    },

    // Cycle 19
    {
        "en": "Corporate profits should be taxed very little or not at all by the state.",
        "fr": "Les bénéfices des entreprises devraient être très peu ou pas du tout imposés par l'État.",
        "de": "Unternehmensgewinne sollten vom Staat nur sehr gering oder gar nicht besteuert werden.",
        "effect": {"econ": -10.9, "govt": 0}
    },
    {
        "en": "State-mandated professional licenses for doctors and lawyers should be abolished.",
        "fr": "Les diplômes et licences d'État obligatoires pour exercer comme médecin ou avocat devraient être supprimés.",
        "de": "Staatlich vorgeschriebene Zulassungen und Approbationen fÃ¼r Berufe wie Arzt oder Rechtsanwalt sollten abgeschafft werden.",
        "effect": {"econ": 0, "govt": 14.6}
    },

    // Cycle 20
    {
        "en": "Large corporations and factories should be owned by the state rather than private shareholders.",
        "fr": "Les grandes entreprises et usines devraient appartenir à l'État plutôt qu'à des actionnaires privés.",
        "de": "GroÃe Unternehmen und Fabriken sollten dem Staat gehÃ¶ren statt privaten AktionÃ¤ren.",
        "effect": {"econ": 23.4, "govt": 0}
    },
    {
        "en": "Publicly insulting national symbols such as the flag should be a criminal offense.",
        "fr": "L'outrage public aux symboles nationaux comme le drapeau devrait être sanctionné pénalement.",
        "de": "Die Ã¶ffentliche Verunglimpfung nationaler Symbole wie der Flagge sollte strafrechtlich verfolgt werden.",
        "effect": {"econ": 0, "govt": -14.1}
    },

    // Cycle 21
    {
        "en": "Central banks should be abolished in favor of competing private currencies.",
        "fr": "Les banques centrales devraient être supprimées au profit de monnaies privées concurrentes.",
        "de": "Zentralbanken sollten zugunsten konkurrierender privater WÃ¤hrungen abgeschafft werden.",
        "effect": {"econ": -23.4, "govt": 0}
    },
    {
        "en": "National borders should be fully open to free movement of people.",
        "fr": "Les frontières nationales devraient être totalement ouvertes à la libre circulation des personnes.",
        "de": "Nationale Grenzen sollten fÃ¼r die freie Bewegung von Menschen vollstÃ¤ndig offen sein.",
        "effect": {"econ": 0, "govt": 14.0}
    },

    // Cycle 22
    {
        "en": "Agricultural land and housing should be collectively owned rather than privately owned.",
        "fr": "Les terres agricoles et les logements devraient relever de la propriété collective plutôt que privée.",
        "de": "Landwirtschaftliche FlÃ¤chen und Wohnraum sollten eher in kollektivem als in privatem Eigentum stehen.",
        "effect": {"econ": 30.0, "govt": 0}
    },
    {
        "en": "Terrorism suspects should be subject to administrative detention without prior trial.",
        "fr": "Les personnes soupçonnées de terrorisme devraient pouvoir être placées en détention administrative sans procès préalable.",
        "de": "TerrorverdÃ¤chtige sollten ohne vorheriges Gerichtsverfahren in Verwaltungshaft genommen werden kÃ¶nnen.",
        "effect": {"econ": 0, "govt": -26.0}
    },

    // Cycle 23
    {
        "en": "Highways should be managed and funded by private companies (via tolls) rather than by the state.",
        "fr": "Les autoroutes devraient être gérées et financées par des entreprises privées (via des péages) plutôt que par l'État.",
        "de": "Autobahnen sollten von privaten Unternehmen (Ã¼ber MautgebÃ¼hren) statt vom Staat betrieben und finanziert werden.",
        "effect": {"econ": -23.4, "govt": 0}
    },
    {
        "en": "Law-abiding adults should have the legal right to own firearms for self-defense.",
        "fr": "Les adultes sans casier judiciaire devraient avoir le droit légal de détenir des armes à feu pour leur légitime défense.",
        "de": "Unbescholtene Erwachsene sollten das gesetzliche Recht haben, Schusswaffen zur Selbstverteidigung zu besitzen.",
        "effect": {"econ": 0, "govt": 19.5}
    },

    // Cycle 24
    {
        "en": "The state should enforce strict food and drug safety standards on private companies.",
        "fr": "L'État devrait imposer des normes strictes de sécurité alimentaire et pharmaceutique aux entreprises privées.",
        "de": "Der Staat sollte privaten Unternehmen strenge Lebensmittel- und Arzneimittelsicherheitsstandards vorschreiben.",
        "effect": {"econ": 8.1, "govt": 0}
    },
    {
        "en": "Street demonstrations should require prior police authorization.",
        "fr": "Les manifestations de rue devraient nécessiter une autorisation préalable de la police.",
        "de": "StraÃendemonstrationen sollten eine vorherige Genehmigung der Polizei erfordern.",
        "effect": {"econ": 0, "govt": -24.8}
    }
];
