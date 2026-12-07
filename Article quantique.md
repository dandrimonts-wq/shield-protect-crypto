Vos clés ne sont pas éternelles : le risque quantique que la crypto ignore encore
Aucun ordinateur quantique ne peut aujourd'hui casser Bitcoin ou Ethereum. Mais les signatures qui protègent vos fonds ont une date de péremption, et personne ne sait exactement laquelle.
Ce qui protège vos fonds aujourd'hui
Quand vous envoyez des cryptos, vous prouvez que vous possédez la clé privée sans la révéler. C'est le rôle de la signature numérique.
• Bitcoin et Ethereum utilisent ECDSA (courbe secp256k1).
• Solana utilise Ed25519.
• Ces schémas reposent sur la difficulté du logarithme discret sur courbe elliptique. Pour un ordinateur classique, retrouver une clé privée à partir d'une clé publique prendrait un temps astronomique.
Pourquoi le quantique change la donne
En 1994, le mathématicien Peter Shor a décrit un algorithme qui résout ce problème en temps polynomial sur un ordinateur quantique suffisamment puissant. Cela vaut pour ECDSA comme pour Ed25519.
Conséquence : avec une machine assez grande, quelqu'un pourrait déduire votre clé privée à partir de votre clé publique et signer à votre place.
Les ordres de grandeur évoluent vite. Les estimations de ressources nécessaires ont fortement baissé ces dernières années grâce à de meilleurs algorithmes et à la correction d'erreurs. Elles restent très au-dessus des machines actuelles, qui ont des milliers de qubits physiques bruités et non des millions de qubits fiables. Le risque est réel, mais il n'est pas imminent. La vraie question est : quand faut-il commencer à s'y préparer ?
Le point faible : les clés publiques exposées
Toutes les adresses ne sont pas exposées de la même façon.
• Adresse jamais utilisée pour dépenser : seule une empreinte (hash) de la clé publique est visible. Le risque est plus faible.
• Adresse qui a déjà émis une transaction : la clé publique est révélée sur la blockchain, et elle y reste pour toujours.
• Adresses réutilisées, anciens formats (P2PK), comptes Ethereum actifs, certains schémas comme Taproot : la clé publique est exposée dès le départ ou après la première dépense.
Plusieurs analyses estiment qu'une part significative des bitcoins, de l'ordre d'un quart selon certaines études, se trouve sur des adresses dont la clé publique est déjà visible. Sur les chaînes à comptes comme Ethereum ou Solana, l'exposition est structurelle.
Le plus inquiétant est que la blockchain est publique et permanente. Un attaquant n'a pas besoin d'une machine quantique aujourd'hui : il lui suffit d'attendre.
Les solutions existent, la migration est le vrai problème
En août 2024, le NIST a publié ses premiers standards de cryptographie post-quantique :
• ML-DSA (FIPS 204), signatures à base de réseaux euclidiens ;
• SLH-DSA (FIPS 205), signatures à base de fonctions de hachage ;
• FN-DSA (Falcon), en cours de standardisation.
Le défi est ailleurs. Ces signatures sont bien plus volumineuses que celles d'aujourd'hui. Les migrer exige des changements de protocole, des débats de gouvernance (BIP côté Bitcoin, EIP côté Ethereum) et la participation de millions d'utilisateurs. Une migration de cette ampleur se compte en années. Un risque qui paraît lointain peut donc être déjà urgent.
Ce qu'il manque : de la visibilité
Aujourd'hui, la plupart des entreprises Web3 (exchanges, protocoles DeFi, custodians, projets de tokens) ne peuvent pas répondre à des questions simples :
• Quelle part de nos fonds est sur des adresses à clé publique exposée ?
• Quels schémas de signature nos contrats et nos wallets utilisent-ils ?
• Où sont nos dépendances cryptographiques critiques (multisig, bridges, oracles) ?
• Où en est la technologie quantique, et à quelle vitesse ?
Sans réponse, impossible de planifier ni de prioriser.
Comment notre solution surveille ce risque
Nous ne sommes pas un portefeuille et nous ne gardons aucune clé. Nous sommes un tableau de bord de surveillance du risque quantique. Il s'appuie sur quatre piliers :
1.  Cartographie de l'exposition. Nous analysons les adresses et contrats d'une organisation pour identifier les clés publiques exposées et les schémas de signature utilisés.
2.  Score de préparation post-quantique. Une note claire, calculée à partir de l'exposition, de l'agilité cryptographique (la capacité à changer d'algorithme), de la gouvernance et de l'état de migration.
3.  Veille technologique. Nous suivons les avancées matérielles et algorithmiques, ainsi que les évolutions des standards, pour ajuster l'horizon de risque.
4.  Plan d'action priorisé. Les chantiers sont classés par impact : réorganiser les fonds, éviter la réutilisation d'adresses, préparer la migration, suivre les propositions des protocoles.
Le résultat : vous passez d'une inquiétude vague à une feuille de route chiffrée.
Conclusion
La menace quantique n'est pas pour demain matin, mais les décisions à prendre le sont, car la migration prend des années. Les organisations qui mesurent leur exposition dès maintenant auront le choix du calendrier. Les autres le subiront.
Évaluez votre niveau de préparation avant que quelqu'un d'autre ne le fasse pour vous.