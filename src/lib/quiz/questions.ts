import type { Question, QuestionOption } from "./types";

const allTopics: QuestionOption[] = [
  {
    value: "werewolf",
    label: {
      en: "Werewolf",
      fr: "Loup-garou",
      de: "Werwolf",
      es: "Hombre lobo",
    },
    emoji: "🐺",
  },
  {
    value: "action",
    label: { en: "Action", fr: "Action", de: "Action", es: "Acción" },
    emoji: "💃",
  },
  {
    value: "royal_obsession",
    label: {
      en: "Royal Obsession",
      fr: "Obsession royale",
      de: "Königliche Obsession",
      es: "Obsesión real",
    },
    emoji: "👑",
  },
  {
    value: "billionaire",
    label: {
      en: "Billionaire",
      fr: "Milliardaire",
      de: "Milliardär",
      es: "Multimillonario",
    },
    emoji: "🤑",
  },
  {
    value: "romance",
    label: {
      en: "Romance",
      fr: "Romance",
      de: "Romantik",
      es: "Romance",
    },
    emoji: "🥰",
  },
  {
    value: "young_adult",
    label: {
      en: "Young Adult",
      fr: "Jeune adulte",
      de: "Junge Erwachsene",
      es: "Joven adulto",
    },
    emoji: "👩",
  },
  {
    value: "bad_boy",
    label: {
      en: "Bad Boy",
      fr: "Bad Boy",
      de: "Bad Boy",
      es: "Chico malo",
    },
    emoji: "🤠",
  },
];

const topicsByAge: Record<string, string[]> = {
  "18-29": [
    "werewolf",
    "action",
    "romance",
    "young_adult",
    "bad_boy",
    "royal_obsession",
    "billionaire",
  ],
  "30-39": ["romance", "royal_obsession", "billionaire", "werewolf", "action"],
  "40-49": ["royal_obsession", "billionaire", "romance", "werewolf", "action"],
  "50+": ["romance", "royal_obsession", "billionaire", "action"],
};

export const questions: Question[] = [
  {
    id: "1",
    order: 1,
    type: "single-select",
    layout: "vertical",
    title: {
      en: "What is your preferred language?",
      fr: "Quelle est votre langue préférée ?",
      de: "Was ist Ihre bevorzugte Sprache?",
      es: "¿Cuál es tu idioma preferido?",
    },
    subtitle: {
      en: "Choose language",
      fr: "Choisissez la langue",
      de: "Sprache wählen",
      es: "Elige idioma",
    },
    options: [
      {
        value: "en",
        label: { en: "English", fr: "English", de: "English", es: "English" },
      },
      {
        value: "fr",
        label: { en: "French", fr: "French", de: "French", es: "French" },
      },
      {
        value: "de",
        label: { en: "German", fr: "German", de: "German", es: "German" },
      },
      {
        value: "es",
        label: {
          en: "Spanish",
          fr: "Spanish",
          de: "Spanish",
          es: "Spanish",
        },
      },
    ],
  },
  {
    id: "2",
    order: 2,
    type: "single-select",
    layout: "horizontal_grid",
    title: {
      en: "What gender do you identify with?",
      fr: "Quel est votre genre ?",
      de: "Mit welchem Geschlecht identifizieren Sie sich?",
      es: "¿Con qué género te identificas?",
    },
    subtitle: {
      en: "Please share how do you identify yourself",
      fr: "Veuillez partager comment vous vous identifiez",
      de: "Bitte teilen Sie mit, wie Sie sich identifizieren",
      es: "Por favor comparte cómo te identificas",
    },
    options: [
      {
        value: "female",
        label: {
          en: "Female",
          fr: "Femme",
          de: "Weiblich",
          es: "Femenino",
        },
        emoji: "👩",
      },
      {
        value: "male",
        label: {
          en: "Male",
          fr: "Homme",
          de: "Männlich",
          es: "Masculino",
        },
        emoji: "👨",
      },
      {
        value: "other",
        label: { en: "Other", fr: "Autre", de: "Andere", es: "Otro" },
        emoji: "😉",
      },
    ],
  },
  {
    id: "3",
    order: 3,
    type: "single-select",
    layout: "vertical",
    title: {
      en: "What is your age?",
      fr: "Quel est votre âge ?",
      de: "Wie alt sind Sie?",
      es: "¿Cuál es tu edad?",
    },
    options: [
      {
        value: "18-29",
        label: {
          en: "18-29 years",
          fr: "18-29 ans",
          de: "18-29 Jahre",
          es: "18-29 años",
        },
      },
      {
        value: "30-39",
        label: {
          en: "30-39 years",
          fr: "30-39 ans",
          de: "30-39 Jahre",
          es: "30-39 años",
        },
      },
      {
        value: "40-49",
        label: {
          en: "40-49 years",
          fr: "40-49 ans",
          de: "40-49 Jahre",
          es: "40-49 años",
        },
      },
      {
        value: "50+",
        label: { en: "50+", fr: "50+", de: "50+", es: "50+" },
      },
    ],
  },
  {
    id: "4",
    order: 4,
    type: "multiple-select",
    layout: "vertical",
    title: {
      en: "What do you hate the most in a book?",
      fr: "Qu'est-ce que vous détestez le plus dans un livre ?",
      de: "Was hassen Sie am meisten in einem Buch?",
      es: "¿Qué es lo que más odias en un libro?",
    },
    highlightedWords: [
      { word: "hate", color: "#e91e8c" },
      { word: "détestez", color: "#e91e8c" },
      { word: "hassen", color: "#e91e8c" },
      { word: "odias", color: "#e91e8c" },
    ],
    options: [
      {
        value: "lack_of_logic",
        label: {
          en: "Lack of logic",
          fr: "Manque de logique",
          de: "Mangel an Logik",
          es: "Falta de lógica",
        },
      },
      {
        value: "slow_speed",
        label: {
          en: "A slow speed",
          fr: "Un rythme lent",
          de: "Ein langsames Tempo",
          es: "Un ritmo lento",
        },
      },
      {
        value: "lack_of_humor",
        label: {
          en: "Lack of humor",
          fr: "Manque d'humour",
          de: "Mangel an Humor",
          es: "Falta de humor",
        },
      },
      {
        value: "generic_ending",
        label: {
          en: "Way too generic ending",
          fr: "Une fin beaucoup trop générique",
          de: "Ein viel zu allgemeines Ende",
          es: "Un final demasiado genérico",
        },
      },
    ],
  },
  {
    id: "5",
    order: 5,
    type: "multiple-select",
    layout: "wrap_grid",
    maxSelections: 3,
    title: {
      en: "What are your favorite topics?",
      fr: "Quels sont vos sujets préférés ?",
      de: "Was sind Ihre Lieblingsthemen?",
      es: "¿Cuáles son tus temas favoritos?",
    },
    subtitle: {
      en: "Choose up to 3 topics you like",
      fr: "Choisissez jusqu'à 3 sujets que vous aimez",
      de: "Wählen Sie bis zu 3 Themen, die Sie mögen",
      es: "Elige hasta 3 temas que te gusten",
    },
    options: allTopics,
    getOptions: (answers) => {
      const ageAnswer = answers["3"] as string;
      const allowedTopics = topicsByAge[ageAnswer] || topicsByAge["18-29"];
      return allTopics.filter((t) => allowedTopics.includes(t.value));
    },
  },
];

export const TOTAL_QUESTIONS = questions.length;

export function getQuestionById(id: string): Question | undefined {
  return questions.find((q) => q.id === id);
}
