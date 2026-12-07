const translations = {
  fr: {
    navMission:"Notre mission",navPlatform:"Plateforme",navMethod:"Notre méthode",navContact:"Contact",navCta:"Nous contacter",
    eyebrow:"INTELLIGENCE • BLOCKCHAIN • POST-QUANTIQUE",
    heroTitle:'Préparer la sécurité crypto à <span>l’ère quantique.</span>',
    heroLead:"Une veille claire et documentée sur la sécurité des blockchains et leur préparation aux évolutions de la cryptographie post-quantique.",
    heroPrimary:"Découvrir notre approche",heroSecondary:"Notre mission",proofOne:"Informations sourcées",proofTwo:"Suivi des évolutions",proofThree:"Vision indépendante",
    chipTop:"CRYPTO SECURITY INTELLIGENCE",chipBottom:"QUANTUM READINESS",trustIntro:"UNE APPROCHE FONDÉE SUR LES RÉFÉRENCES TECHNIQUES",
    missionKicker:"01 — NOTRE MISSION",missionTitle:'Rendre les enjeux de sécurité <span>plus lisibles.</span>',
    missionCopy:"L'évolution de l'informatique quantique soulève des questions importantes pour les systèmes cryptographiques. Shield Protect Crypto veut aider les acteurs du Web3 à comprendre les informations disponibles, suivre les annonces publiques et identifier les points qui méritent une vérification.",
    missionNote:"Notre rôle : informer, documenter et suivre. Pas promettre une sécurité absolue.",
    platformKicker:"02 — LA PLATEFORME",platformTitle:'Une vision structurée de la <span>préparation quantique.</span>',platformIntro:"Un tableau de bord conçu pour centraliser les informations publiques et leurs sources.",
    featureOneTitle:"Profils blockchain",featureOneCopy:"Consulter des fiches de projets et d'infrastructures avec des informations clairement attribuées à leurs sources.",
    featureTwoTitle:"Veille cryptographique",featureTwoCopy:"Suivre les mécanismes cryptographiques documentés et les évolutions annoncées publiquement.",
    featureThreeTitle:"Suivi post-quantique",featureThreeCopy:"Repérer les initiatives de migration et distinguer les annonces des éléments techniquement vérifiés.",
    featureFourTitle:"Sources & historique",featureFourCopy:"Retrouver les références, les dates de vérification et les informations encore inconnues.",
    methodKicker:"03 — NOTRE MÉTHODE",methodTitle:'La confiance commence par <span>la transparence.</span>',methodCopy:"Chaque information devra être accompagnée de son niveau de preuve. Nous séparons les faits confirmés, les déclarations publiques et les points qui restent à vérifier.",
    statusVerified:"Vérifié",statusVerifiedCopy:"Appuyé par une source consultable",statusAnnounced:"Annoncé",statusAnnouncedCopy:"Déclaration publique d'un projet",statusUnknown:"À confirmer",statusUnknownCopy:"Données insuffisantes ou inconnues",
    disclaimer:"Shield Protect Crypto est un projet d'information et d'analyse en développement. Les contenus ne constituent ni un audit de sécurité, ni une certification, ni un conseil en investissement. Aucune blockchain ne doit être qualifiée de « résistante au quantique » sans preuves techniques suffisantes.",
    contactKicker:"CONSTRUISONS LA SUITE",contactTitle:"La sécurité de demain se prépare aujourd'hui.",contactCopy:"Vous travaillez dans le Web3, la blockchain ou la cybersécurité ? Échangeons sur les besoins du secteur.",contactButton:"Prendre contact",contactNote:"Adresse e-mail provisoire — à configurer avant publication.",footerFounder:"Fondé par Stéphane Dandrimont"
  },
  en: {
    navMission:"Our mission",navPlatform:"Platform",navMethod:"Our approach",navContact:"Contact",navCta:"Get in touch",
    eyebrow:"INTELLIGENCE • BLOCKCHAIN • POST-QUANTUM",
    heroTitle:'Preparing crypto security for the <span>quantum era.</span>',
    heroLead:"Clear, evidence-based intelligence on blockchain security and readiness for developments in post-quantum cryptography.",
    heroPrimary:"Explore our approach",heroSecondary:"Our mission",proofOne:"Source-backed insights",proofTwo:"Progress monitoring",proofThree:"Independent perspective",
    chipTop:"CRYPTO SECURITY INTELLIGENCE",chipBottom:"QUANTUM READINESS",trustIntro:"AN APPROACH GROUNDED IN TECHNICAL REFERENCES",
    missionKicker:"01 — OUR MISSION",missionTitle:'Making security challenges <span>easier to understand.</span>',
    missionCopy:"Advances in quantum computing raise important questions for cryptographic systems. Shield Protect Crypto aims to help Web3 stakeholders understand available information, follow public announcements and identify areas that warrant verification.",
    missionNote:"Our role: inform, document and monitor. Not promise absolute security.",
    platformKicker:"02 — THE PLATFORM",platformTitle:'A structured view of <span>quantum readiness.</span>',platformIntro:"A dashboard designed to bring public information and its sources together.",
    featureOneTitle:"Blockchain profiles",featureOneCopy:"Explore project and infrastructure profiles with information clearly attributed to its sources.",
    featureTwoTitle:"Cryptography monitoring",featureTwoCopy:"Track documented cryptographic mechanisms and publicly announced developments.",
    featureThreeTitle:"Post-quantum progress",featureThreeCopy:"Identify migration initiatives and distinguish announcements from technically verified evidence.",
    featureFourTitle:"Sources & history",featureFourCopy:"Review references, verification dates and information that remains unknown.",
    methodKicker:"03 — OUR APPROACH",methodTitle:'Trust starts with <span>transparency.</span>',methodCopy:"Every data point should carry an evidence status. We separate confirmed facts, public statements and items that still need verification.",
    statusVerified:"Verified",statusVerifiedCopy:"Supported by an accessible source",statusAnnounced:"Announced",statusAnnouncedCopy:"Public statement from a project",statusUnknown:"Unconfirmed",statusUnknownCopy:"Insufficient or unknown data",
    disclaimer:"Shield Protect Crypto is an information and analysis project under development. Content is not a security audit, certification or investment advice. No blockchain should be described as quantum-resistant without sufficient technical evidence.",
    contactKicker:"BUILD WHAT'S NEXT",contactTitle:"Tomorrow's security starts today.",contactCopy:"Working in Web3, blockchain or cybersecurity? Let's discuss the needs of the industry.",contactButton:"Contact us",contactNote:"Placeholder email address — configure before publishing.",footerFounder:"Founded by Stéphane Dandrimont"
  }
};
let currentLanguage = "fr";
const toggle = document.getElementById("languageToggle");
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  toggle.textContent = language === "fr" ? "EN" : "FR";
  toggle.setAttribute("aria-label", language === "fr" ? "Switch to English" : "Passer en français");
}
toggle.addEventListener("click", () => setLanguage(currentLanguage === "fr" ? "en" : "fr"));
document.getElementById("year").textContent = new Date().getFullYear();
