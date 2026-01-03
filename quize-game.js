const questions = []; // This is an array of 5 real question objects.

const questionMath1 = {
  category: "Mathematics",
  question: "What is the value of π (pi) rounded to two decimal places?",
  choices: ["3.12", "3.14", "3.16", "3.18"],
  answer: "3.14" // correctAnswer is included in the choices array.
};

const questionGeo1 = {
  category: "Geography",
  question: "Which country has the most deserts in the world?",
  choices: ["Australia", "Saudi Arabia", "Egypt", "India"],
  answer: "Australia" // correctAnswer is included in the choices array.
};

const questionScience1 = {
  category: "Science",
  question: "What gas do plants absorb from the air to perform photosynthesis?",
  choices: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
  answer: "Carbon Dioxide" // correctAnswer is included in the choices array.
};

const questionHistory1 = {
  category: "History",
  question: "Who was the first person to walk on the Moon?",
  choices: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"],
  answer: "Neil Armstrong" // correctAnswer is included in the choices array.
};

const questionGK1 = {
  category: "General Knowledge",
  question: "Which planet is known as the Red Planet?",
  choices: ["Venus", "Mars", "Jupiter", "Saturn"],
  answer: "Mars" // correctAnswer is included in the choices array.
};

questions.push(questionMath1, questionGeo1, questionScience1, questionHistory1, questionGK1);

function getRandomQuestion(arrOfQues) {
  const randomIndex = Math.floor(Math.random() * arrOfQues.length);
  const randomQues = arrOfQues[randomIndex];
  return randomQues;
}

const randomQuestion = getRandomQuestion(questions);

function getRandomComputerChoice(arrOfChoices) {
  const randomIndex = Math.floor(Math.random() * arrOfChoices.length);
  const randomAnswer = arrOfChoices[randomIndex];
  return randomAnswer;
}

const computerChoice = getRandomComputerChoice(randomQuestion.choices);

function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  } else {
    return "The computer's choice is wrong. The correct answer is: " + question.answer;
  }
}

console.log(getResults(randomQuestion, computerChoice));