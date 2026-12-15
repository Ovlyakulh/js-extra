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
