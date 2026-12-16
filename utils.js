{
  let num = 266219;

  let digits = String(num)
    .split("")
    .reduce((sum, num) => {
      return sum * num;
    }, 1);

  let powerSum = digits ** 3;
  let firstTwoNummers = String(powerSum).slice(0, 2);

  console.log(firstTwoNummers);
}


let lang = prompt("ru? or en?");
if (lang === "ru") {
  console.log(
    "Понедельник, Вторник, Среда, Четверг, Пятница, Субота, Воскресенье",
  );
} else {
  console.log("Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday");
}

switch (lang) {
  case "ru":
    console.log(
      "Понедельник, Вторник, Среда, Четверг, Пятница, Субота, Воскресенье",
    );
    break;
  case "en":
    console.log(
      "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",
    );
    break;
}

const days = {
  ru: [
    "Понедельник",
    " Вторник",
    " Среда",
    " Четверг",
    " Пятница",
    " Субота",
    " Воскресенье",
  ],
  en: [
    "Monday",
    " Tuesday",
    " Wednesday",
    " Thursday",
    " Friday",
    " Saturday",
    " Sunday",
  ],
};
console.log(String(days[lang]));

let namePerson = prompt("Ведите значение Переменной");
let userName =
  namePerson === "Артем"
    ? console.log("директор")
    : namePerson === "Александр"
      ? console.log("преподаватель")
      : console.log("студент");
