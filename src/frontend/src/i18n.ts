export type Locale = "en" | "de" | "fr";

export function detectLocale(): Locale {
  const lang = navigator.language || "en";
  if (lang.startsWith("de")) return "de";
  if (lang.startsWith("fr")) return "fr";
  return "en";
}

export interface Translations {
  tagline: string;
  howToTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  formTitle: string;
  namePlaceholder: string;
  linkPlaceholder: string;
  passwordPlaceholder: string;
  passwordHint: string;
  submitButton: string;
  successMessage: string;
  linksTitle: string;
  passwordRequired: string;
  unlockButton: string;
  wrongPassword: string;
  emptyState: string;
  viewLink: string;
  footerNote: string;
  nameLabel: string;
  linkLabel: string;
  passwordLabel: string;
  errorNameRequired: string;
  errorLinkInvalid: string;
  errorPasswordWrong: string;
}

const translations: Record<Locale, Translations> = {
  en: {
    tagline: "We would love to see your photos from our special day",
    howToTitle: "How to share your iCloud photos",
    step1Title: "Open Photos and tap Select",
    step1Desc:
      "Open the Photos app on your iPhone, tap 'Select' in the top right corner.",
    step2Title: "Select photos and tap Share",
    step2Desc:
      "Select the photos you want to share, then tap the share icon at the bottom left.",
    step3Title: "Copy iCloud Link",
    step3Desc:
      "Scroll down in the share sheet and tap 'Copy iCloud Link'. The link will be copied to your clipboard.",
    formTitle: "Share your photos with us",
    nameLabel: "Your name",
    namePlaceholder: "Enter your name",
    linkLabel: "iCloud photo link",
    linkPlaceholder: "https://share.icloud.com/...",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter password",
    passwordHint: "Hint: our new last name",
    submitButton: "Share photos",
    successMessage: "Thank you! Your photos have been shared.",
    linksTitle: "Submitted photo links",
    passwordRequired: "Enter the password to view submitted links",
    unlockButton: "Unlock",
    wrongPassword: "Incorrect password. Please try again.",
    emptyState: "No photo links have been submitted yet.",
    viewLink: "View photos",
    footerNote: "Made with love for Charlotte & Elias",
    errorNameRequired: "Please enter your name.",
    errorLinkInvalid:
      "Please enter a valid iCloud share link (https://share.icloud.com/...).",
    errorPasswordWrong: "Incorrect password.",
  },
  de: {
    tagline: "Wir freuen uns auf eure Fotos von unserem besonderen Tag",
    howToTitle: "So teilt ihr eure iCloud-Fotos",
    step1Title: "Fotos-App oeffnen und 'Auswaehlen' tippen",
    step1Desc:
      "Oeffne die Fotos-App auf deinem iPhone und tippe oben rechts auf 'Auswaehlen'.",
    step2Title: "Fotos auswaehlen und teilen",
    step2Desc:
      "Waehle die Fotos aus, die du teilen moechtest, und tippe dann unten links auf das Teilen-Symbol.",
    step3Title: "iCloud-Link kopieren",
    step3Desc:
      "Scrolle im Teilen-Menue nach unten und tippe auf 'iCloud-Link kopieren'. Der Link wird in deine Zwischenablage kopiert.",
    formTitle: "Teilt eure Fotos mit uns",
    nameLabel: "Dein Name",
    namePlaceholder: "Namen eingeben",
    linkLabel: "iCloud-Fotolink",
    linkPlaceholder: "https://share.icloud.com/...",
    passwordLabel: "Passwort",
    passwordPlaceholder: "Passwort eingeben",
    passwordHint: "Hinweis: unser neuer Nachname",
    submitButton: "Fotos teilen",
    successMessage: "Vielen Dank! Deine Fotos wurden geteilt.",
    linksTitle: "Eingereichte Fotolinks",
    passwordRequired:
      "Gib das Passwort ein, um die eingereichten Links zu sehen",
    unlockButton: "Entsperren",
    wrongPassword: "Falsches Passwort. Bitte versuche es erneut.",
    emptyState: "Es wurden noch keine Fotolinks eingereicht.",
    viewLink: "Fotos ansehen",
    footerNote: "Mit Liebe gemacht fuer Charlotte & Elias",
    errorNameRequired: "Bitte gib deinen Namen ein.",
    errorLinkInvalid:
      "Bitte gib einen gueltigen iCloud-Link ein (https://share.icloud.com/...).",
    errorPasswordWrong: "Falsches Passwort.",
  },
  fr: {
    tagline: "Nous aimerions voir vos photos de notre jour special",
    howToTitle: "Comment partager vos photos iCloud",
    step1Title: "Ouvrir Photos et appuyer sur Selectionner",
    step1Desc:
      "Ouvrez l'application Photos sur votre iPhone, appuyez sur 'Selectionner' en haut a droite.",
    step2Title: "Selectionner les photos et appuyer sur Partager",
    step2Desc:
      "Selectionnez les photos que vous souhaitez partager, puis appuyez sur l'icone de partage en bas a gauche.",
    step3Title: "Copier le lien iCloud",
    step3Desc:
      "Faites defiler vers le bas dans la feuille de partage et appuyez sur 'Copier le lien iCloud'. Le lien sera copie dans votre presse-papiers.",
    formTitle: "Partagez vos photos avec nous",
    nameLabel: "Votre nom",
    namePlaceholder: "Entrez votre nom",
    linkLabel: "Lien photo iCloud",
    linkPlaceholder: "https://share.icloud.com/...",
    passwordLabel: "Mot de passe",
    passwordPlaceholder: "Entrez le mot de passe",
    passwordHint: "Indice : notre nouveau nom de famille",
    submitButton: "Partager les photos",
    successMessage: "Merci ! Vos photos ont ete partagees.",
    linksTitle: "Liens photos soumis",
    passwordRequired: "Entrez le mot de passe pour voir les liens soumis",
    unlockButton: "Deverrouiller",
    wrongPassword: "Mot de passe incorrect. Veuillez reessayer.",
    emptyState: "Aucun lien photo n'a encore ete soumis.",
    viewLink: "Voir les photos",
    footerNote: "Fait avec amour pour Charlotte & Elias",
    errorNameRequired: "Veuillez entrer votre nom.",
    errorLinkInvalid:
      "Veuillez entrer un lien de partage iCloud valide (https://share.icloud.com/...).",
    errorPasswordWrong: "Mot de passe incorrect.",
  },
};

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}
