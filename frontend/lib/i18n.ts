export type Language = "en" | "de";

export interface Translations {
  appName: string;
  startOver: string;
  tagline: string;
  description: string;
  makeFont: string;
  free: string;
  noSignup: string;
  instant: string;
  drawLetters: string;
  snapPangram: string;
  writeOnPaper: string;
  shuffle: string;
  tapToUpload: string;
  dragAndDrop: string;
  takePhoto: string;
  uploadImage: string;
  drawThisLetter: string;
  clear: string;
  next: string;
  finish: string;
  processingSteps: [string, string, string, string];
  fontReady: string;
  typeOnNote: string;
  size: string;
  startTyping: string;
  share: string;
  editLetters: string;
  saveAsImage: string;
  downloadTtf: string;
  titleYourFont: string;
  yourName: string;
  download: string;
  lettersExtracted: (count: number, chars: string) => string;
  imageCopied: string;
  charsetBasic: string;
  charsetExtended: string;
}

const en: Translations = {
  appName: "hand of you",
  startOver: "start over",
  tagline: "turn your handwriting\ninto a font",
  description:
    "snap a photo of your handwriting or draw letters on screen. we'll make a font file you can use anywhere.",
  makeFont: "make your font",
  free: "free",
  noSignup: "no signup",
  instant: "instant",
  drawLetters: "draw letters",
  snapPangram: "snap a pangram",
  writeOnPaper: "write this on paper",
  shuffle: "shuffle →",
  tapToUpload: "tap to upload or take a photo",
  dragAndDrop: "or drag & drop an image",
  takePhoto: "take photo",
  uploadImage: "upload image",
  drawThisLetter: "draw this letter",
  clear: "clear",
  next: "next",
  finish: "finish",
  processingSteps: [
    "reading your handwriting",
    "tracing letter shapes",
    "building font glyphs",
    "assembling your font",
  ],
  fontReady: "your font is ready",
  typeOnNote: "type on the note",
  size: "size",
  startTyping: "start typing...",
  share: "share",
  editLetters: "edit letters",
  saveAsImage: "save as image",
  downloadTtf: "download .ttf",
  titleYourFont: "title your font",
  yourName: "your name",
  download: "download",
  lettersExtracted: (count, chars) => `${count} letters extracted: ${chars}`,
  imageCopied: "image copied to clipboard",
  charsetBasic: "lowercase only",
  charsetExtended: "uppercase + lowercase",
};

const de: Translations = {
  appName: "hand von dir",
  startOver: "neu starten",
  tagline: "Verwandle deine Handschrift\nin eine Schrift",
  description:
    "Fotografiere deine Handschrift oder zeichne Buchstaben auf dem Bildschirm. Wir erstellen eine Schriftdatei, die du überall nutzen kannst.",
  makeFont: "Schrift erstellen",
  free: "kostenlos",
  noSignup: "kein Login",
  instant: "sofort",
  drawLetters: "Buchstaben zeichnen",
  snapPangram: "Pangram fotografieren",
  writeOnPaper: "Schreib das auf Papier",
  shuffle: "neu →",
  tapToUpload: "Tippen zum Hochladen oder Foto aufnehmen",
  dragAndDrop: "oder Bild hierher ziehen",
  takePhoto: "Foto aufnehmen",
  uploadImage: "Bild hochladen",
  drawThisLetter: "Zeichne diesen Buchstaben",
  clear: "löschen",
  next: "weiter",
  finish: "fertig",
  processingSteps: [
    "Handschrift wird erkannt",
    "Buchstabenformen werden erfasst",
    "Schrift-Glyphen werden erstellt",
    "Deine Schrift wird zusammengestellt",
  ],
  fontReady: "Deine Schrift ist fertig",
  typeOnNote: "auf der Notiz tippen",
  size: "Größe",
  startTyping: "Hier tippen...",
  share: "teilen",
  editLetters: "Buchstaben bearbeiten",
  saveAsImage: "als Bild speichern",
  downloadTtf: ".ttf herunterladen",
  titleYourFont: "Schrift benennen",
  yourName: "Dein Name",
  download: "herunterladen",
  lettersExtracted: (count, chars) =>
    `${count} Buchstaben gefunden: ${chars}`,
  imageCopied: "Bild in Zwischenablage kopiert",
  charsetBasic: "nur Kleinbuchstaben",
  charsetExtended: "Groß- und Kleinbuchstaben",
};

export const TRANSLATIONS: Record<Language, Translations> = { en, de };
