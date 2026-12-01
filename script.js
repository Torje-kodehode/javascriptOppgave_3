/******************************************************************************
 * OPPGAVE 1
 ******************************************************************************/

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
  {
    name: "Thomas",
    male: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"],
  },
  {
    name: "Susan",
    male: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"],
  },
  {
    name: "Monica",
    male: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"],
  },
  {
    name: "Avery",
    male: true,
    age: 28,
    hobbies: ["writing", "games", "memes"],
  },
  {
    name: "Phillip",
    male: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"],
  },
  {
    name: "Otto",
    male: true,
    age: 36,
    hobbies: ["movies", "cinema", "music"],
  },
  {
    name: "Annabelle",
    male: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping"],
  },
  {
    name: "Cathy",
    male: false,
    age: 18,
    hobbies: ["design", "drawing", "css"],
  },
];

let combinedAge = 0;

for (let i = 0; i < people.length; i++) {
  const person = people[i];

  // Otto skal hoppes over og ikke endres.
  if (person.name === "Otto") {
    continue;
  }

  // Velg en tilfeldig by.
  const randomIndex = Math.floor(Math.random() * cities.length);
  person.city = cities[randomIndex];

  // Sett tittel basert på male-verdien.
  if (person.male === true) {
    person.title = "Mr.";
  } else {
    person.title = "Ms.";
  }

  // Øk alderen med to år.
  person.age += 2;

  // Legg coding først i hobby-arrayet.
  person.hobbies.unshift("coding");

  // Legg den oppdaterte alderen til samlet alder.
  combinedAge += person.age;
}

// Otto er hoppet over, derfor deler vi på antallet personer minus én.
let averageAge = combinedAge / (people.length - 1);

console.log("Oppgave 1:");
console.log(people);
console.log("Combined age:", combinedAge);
console.log("Average age:", averageAge);

/******************************************************************************
 * OPPGAVE 2
 ******************************************************************************/

function diceRoller(numberOfDice, numberOfSides) {
  const results = [];

  for (let i = 0; i < numberOfDice; i++) {
    const roll = Math.floor(Math.random() * numberOfSides) + 1;
    results.push(roll);
  }

  return results;
}

console.log("Oppgave 2:");
console.log(diceRoller(4, 6));
console.log(diceRoller(6, 6));
console.log(diceRoller(5, 20));

/******************************************************************************
 * OPPGAVE 3
 ******************************************************************************/

function cleanText(words) {
  const cleanedWords = [];

  for (const word of words) {
    const cleanedWord = word.trim().toLowerCase();
    cleanedWords.push(cleanedWord);
  }

  return cleanedWords.join(" ");
}

const messyWords = [
  " thIS",
  "teXt  ",
  " nEeds ",
  "to",
  "BE",
  "cleANED   ",
  " Up",
];

console.log("Oppgave 3:");
console.log(cleanText(messyWords));

/******************************************************************************
 * OPPGAVE 4
 ******************************************************************************/

function doubleSwap(string, charA, charB) {
  let result = "";

  for (const char of string) {
    if (char === charA) {
      result += charB;
    } else if (char === charB) {
      result += charA;
    } else {
      result += char;
    }
  }

  return result;
}

console.log("Oppgave 4:");

console.log(doubleSwap("this is a string", "i", "s"));

console.log(doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a"));

console.log(doubleSwap("what is the point of this?", "o", "t"));

/******************************************************************************
 * OPPGAVE 5 – EKSTRA UTFORDRING
 ******************************************************************************/

const greetings = [
  "Hello, how are you today?",
  "Diciamo ciao prima di andare!",
  "Salut, ça va bien?",
  "Kannst du mich hören? Hallo!",
  "Hva er regex?",
  "Nos saludamos con un alegre hola.",
  "Ona pomachała i powiedziała cześć z uśmiechem.",
  "Good afternoon gentlemen!",
];

function helloChecker(string) {
  // Oppslagsobjekt med hilsen og tilhørende språk.
  const helloWords = {
    hello: "engelsk",
    ciao: "italiensk",
    salut: "fransk",
    hallo: "tysk",
    hola: "spansk",
    czesc: "polsk",
    cześć: "polsk",
  };

  // Små bokstaver og oppdeling i enkeltord.
  const words = string.toLowerCase().split(" ");

  for (const word of words) {
    // Fjern tegn rundt ordet, men behold bokstaver.
    const cleanWord = word.replace(/[^\p{L}]/gu, "");

    if (helloWords[cleanWord]) {
      return `HELLO oppdaget på ${helloWords[cleanWord]}.`;
    }
  }

  return "Ingen HELLO oppdaget.";
}

console.log("Oppgave 5:");

for (const greeting of greetings) {
  console.log(helloChecker(greeting));
}
